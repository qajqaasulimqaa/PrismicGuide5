import { createClient } from "@/prismicio";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import Link from "next/link";
import AnimatedMenu from "@/animation/animatedmenu";

export const revalidate = 60;

export default async function Header() {
  const client = createClient();
  const settings = await client.getSingle("settings");

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* LOGO */}
          <PrismicNextLink href="/">
            <PrismicNextImage
              field={settings.data.logo}
              className="h-10 w-auto"
              alt=""
            />
          </PrismicNextLink>

          {/* MENU */}
          <ul className="flex gap-8">
{/* MENU */}
<AnimatedMenu>
  {settings.data.navigation.map((item) => (
    <li key={item.label}>
      <PrismicNextLink
        field={item.about_us}
        className="text-gray-700 hover:text-black font-medium font-sans"
      >
        {item.label}
      </PrismicNextLink>
    </li>
  ))}
</AnimatedMenu>
          </ul>

        </div>
      </div>
    </header>
  );
}
