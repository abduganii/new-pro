import { Activity, Amphora, AppWindowMac, Box, Boxes, Cannabis, Cat, ChartBarStacked, ChartNoAxesGantt, CloudUpload, LayoutDashboard, MessageCircleMore, TableOfContents, Type, User, UserCog, Users, Utensils } from "lucide-react";
import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// eslint-disable-next-line react-refresh/only-export-components
export const SiteBardata = {
  user: {
    name: "admin",
    email: "admin@gmail.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: {

    ADMIN: [
      {
        title: "dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "user",
        url: "/user",
        icon: LayoutDashboard,
      },
    ],

  },
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <>
      <Sidebar collapsible="icon" {...props}>
        <SidebarHeader />

        <SidebarContent>
          {<NavMain items={SiteBardata?.navMain?.["ADMIN"] || []} />}
        </SidebarContent>
        <SidebarFooter>
          <NavUser />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
    </>
  );
}
