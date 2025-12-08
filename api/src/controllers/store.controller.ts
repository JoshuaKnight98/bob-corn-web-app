import { Request, Response } from "express";
import { buyCornSchema } from "models/storeSchemas";
import { accounts } from "utils/accounts";

const userRequests  = new Map<string, {cornPurchased: number, lastRequest: number | null}>();

export const StoreController = {
    getStoreClientInfo: (request: Request, response: Response) => {
        const clientId = request.params.clientId;

        if(clientId === undefined) {
            return response.status(400).json({ error: "clientId is required" });
        }

        if(accounts.find(account => account.id === Number(clientId)) === undefined) {
            return response.status(404).json({ error: "Client not found" });
        }

        let info = (userRequests.get(clientId) || { cornPurchased: 0, lastRequest: 0 }) as { cornPurchased: number, lastRequest: number | null };

        userRequests.set(clientId, info);

        response.json({ clientId, info });
    },
    buyCorn: (request: Request, response: Response) => {
        try{
            const client = buyCornSchema.parse(request.body);

            if(accounts.find(account => account.id === Number(client.clientId)) === undefined) {
                return response.status(404).json({ error: "Client not found" });
            }

            const now = Date.now();

            let data = userRequests.get(client.clientId.toString())
            
            if (!data) {
                data = { lastRequest: Date.now(), cornPurchased: 0 };
            }

            if (now - (data.lastRequest ?? 0) < 60_000 && data.lastRequest !== 0) {
                return response.status(429).json({
                    error: "Too Many Requests",
                    nextAvailableInMs: 60_000 - (now - (data.lastRequest ?? 0))
                });
            }

            const newData = {
                lastRequest: now,
                cornPurchased: data.cornPurchased + 1  // incrementamos contador
            };

            userRequests.set(client.clientId.toString(), newData);

            // Tu lógica del endpoint...
            response.status(200).json({
                ok: true,
                message: "Petición aceptada.",
                dataClient: newData
            });
        } catch (error) {
            response.status(400).json({ message: "Invalid request", error });
        }
    }
}