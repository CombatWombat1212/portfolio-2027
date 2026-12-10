import { getCachedGlobal } from '@/utilities/getGlobals'

export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []

  return (
    <footer className="">
    </footer>
  )
}
