import type { User } from "@/api/user/userModel";
import { prisma } from "@/lib/prisma";

export const users: User[] = [
	{
		id: 1,

	},
	{
		id: 2,
	
	},
];

export class UserRepository {
	async findAllAsync(): Promise<any> {
		return prisma.user.findMany();
	}

	async findByIdAsync(id: number): Promise<User | null> {
		return users.find((user) => user.id === id) || null;
	}
}
