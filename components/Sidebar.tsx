"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Tasks", path: "/tasks" },
    { name: "Projects", path: "/projects" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <nav>
      {links.map((link) => {
        const isActive = pathname.startsWith(link.path);

        return (
          <div key={link.path}>
            <Link
              href={link.path}
              style={{
                display: "block",
                padding: "12px",
                color: isActive ? "blue" : "black",
                fontWeight: isActive ? "bold" : "normal",
              }}
            >
              {link.name}
            </Link>
          </div>
        );
      })}
    </nav>
  );
}
