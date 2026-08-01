import { cache } from "react";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { ensureDefaultFinanceData } from "@/lib/services/default-data";
import { createClient } from "@/lib/supabase/server";

export const requireCurrentUser = cache(async function requireCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    redirect("/login");
  }

  const dbUser = await prisma.user.upsert({
    where: { id: user.id },
    update: { email: user.email },
    create: {
      id: user.id,
      email: user.email,
    },
  });

  await ensureDefaultFinanceData(dbUser.id);

  return dbUser;
});
