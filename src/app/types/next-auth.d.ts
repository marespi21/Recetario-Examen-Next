import "next-auth";
import type { UserRole } from "@/models/User";

declare module "next-auth" {
    interface User {
        role?: UserRole;
    }
    interface Session {
        user: {
            id: string;
            name?: string | null;
            email?: string | null;
            image?: string | null;
            role?: UserRole;
        };
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id?: string;
        role?: UserRole;
    }
}
