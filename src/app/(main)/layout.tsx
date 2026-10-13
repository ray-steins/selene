import { UserProvider } from "@/contexts/UserContex";
import { getCurrentUserFromServer } from "@/data/user";

import Headbar from "./components/layout/headbar/Headbar";

export default async function MainLayout({
  children
}: {
  children: React.ReactNode
}) {
  const currentuser = await getCurrentUserFromServer();

  return (
    <>
      <UserProvider
        initialUser={currentuser ? { ...currentuser, image: currentuser.image ?? null } : undefined}
      >
        <Headbar />
        { children }
      </UserProvider>
    </>
  )
}