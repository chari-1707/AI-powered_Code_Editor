import { Button } from "@/components/ui/button";
import { db } from "@/prisma/db";
import Image from "next/image";

export default async function Home() {
  
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
            <Button>Click Here</Button>
        </div>
    );
}
