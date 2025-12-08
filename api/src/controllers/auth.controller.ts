import { Request, Response } from "express";
import { authSchema } from "models/authSchemas";
import { accounts } from "utils/accounts";

export const AuthController = {
    login: (request: Request, response: Response) => {
        try{
            const {username, password} = authSchema.parse(request.body);
            const account = accounts.find(account => account.username === username && account.password === password);

            if(!account) {
                return response.status(401).json({ message: "Invalid credentials" });
            }

            response.json({ message: "Login successful", account });
        } catch (error) {
            response.status(400).json({ message: "Invalid request", error });
        }
    }
}