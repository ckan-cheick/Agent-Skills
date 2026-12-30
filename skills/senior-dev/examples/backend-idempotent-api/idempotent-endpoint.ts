/**
 * Exemple Senior Backend : Endpoint d'Écriture Idempotent & Failure Path First
 */

import { Request, Response } from "express";

interface IdempotencyStore {
  get(key: string): Promise<{ statusCode: number; body: any } | null>;
  set(key: string, statusCode: number, body: any, ttlSeconds: number): Promise<void>;
  acquireLock(key: string, timeoutMs: number): Promise<boolean>;
  releaseLock(key: string): Promise<void>;
}

export function createOrderHandler(idempotencyStore: IdempotencyStore, orderService: any) {
  return async (req: Request, res: Response) => {
    // 1. RÈGLE 1 : FAILURE PATH FIRST (Validation des préconditions)
    const idempotencyKey = req.header("Idempotency-Key");
    if (!idempotencyKey) {
      return res.status(400).json({
        error: "HEADER_MISSING",
        message: "L'en-tête 'Idempotency-Key' est obligatoire pour cet appel d'écriture.",
      });
    }

    const { customerId, items } = req.body;
    if (!customerId || !Array.isArray(items) || items.length === 0) {
      return res.status(422).json({
        error: "VALIDATION_FAILED",
        message: "Les champs 'customerId' et 'items' (non vide) sont requis.",
      });
    }

    // 2. RÈGLE 5 : VÉRIFICATION D'IDEMPOTENCE
    try {
      const cachedResponse = await idempotencyStore.get(idempotencyKey);
      if (cachedResponse) {
        // Renvoie exactement la réponse d'origine sans réexécuter l'action
        res.setHeader("X-Cache-Lookup", "HIT-IDEMPOTENT");
        return res.status(cachedResponse.statusCode).json(cachedResponse.body);
      }

      // Verrou distribué pour parer aux requêtes concurrentes strictement simultanées
      const locked = await idempotencyStore.acquireLock(idempotencyKey, 5000);
      if (!locked) {
        return res.status(409).json({
          error: "CONCURRENT_REQUEST",
          message: "Une requête identique avec cette clé d'idempotence est en cours de traitement.",
        });
      }

      try {
        // 3. EXÉCUTION DU TRAITEMENT MÉTIER
        const result = await orderService.placeOrder({ customerId, items, idempotencyKey });

        const responsePayload = {
          success: true,
          data: result,
        };

        // Enregistre le résultat pendant 24h (86400 secondes)
        await idempotencyStore.set(idempotencyKey, 201, responsePayload, 86400);

        return res.status(201).json(responsePayload);
      } finally {
        await idempotencyStore.releaseLock(idempotencyKey);
      }
    } catch (error: any) {
      // 4. OBSERVABILITÉ : LOG STRUCTURÉ (RÈGLE 3)
      console.error(JSON.stringify({
        timestamp: new Date().toISOString(),
        event: "ORDER_CREATION_FAILED",
        idempotencyKey,
        customerId,
        errorMessage: error.message,
        stack: error.stack,
      }));

      return res.status(500).json({
        error: "INTERNAL_SERVER_ERROR",
        message: "Une erreur est survenue lors de la validation de la commande.",
      });
    }
  };
}
