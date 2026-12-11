import Headbar from "./components/layout/headbar/Headbar";

export default async function MainLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Headbar />
      { children }
    </>
  )
}