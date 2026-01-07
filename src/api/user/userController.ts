import type { Request, RequestHandler, Response } from "express";

import { userService } from "@/api/user/userService";
import { prisma } from "@/lib/prisma";

class UserController {
	public getUsers: RequestHandler = async (_req: Request, res: Response) => {
		const allUsers = await userService.findAll()
		console.log('All users:', JSON.stringify(allUsers, null, 2))
		res.status(200).send(allUsers);
	};

	public getUser: RequestHandler = async (req: Request, res: Response) => {
		const id = Number.parseInt(req.params.id as string, 10);
		const serviceResponse = await userService.findById(id);
		res.status(serviceResponse.statusCode).send(serviceResponse);
	};
}

export const userController = new UserController();
