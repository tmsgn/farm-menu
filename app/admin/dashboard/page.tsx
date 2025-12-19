import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProductList } from "./product-list";
import { ProductForm } from "./product-form";
import { LogoutButton } from "./logout-button";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-green-50 via-amber-50 to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-green-900 mb-2">
                Admin Dashboard
              </h1>
              <p className="text-green-700">Manage your farm products menu</p>
            </div>
            <LogoutButton />
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <ProductForm />
          </div>
          <div className="lg:col-span-2">
            <ProductList />
          </div>
        </div>
      </div>
    </div>
  );
}
