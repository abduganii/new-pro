"use client";

import { ChevronRight, type LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, Location, useLocation } from "react-router-dom";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  // useSidebar,
} from "@/components/ui/sidebar";

interface NavMainItem  {
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  sub_menu?:NavMainItem[]
  items?: {
    title: string;
    url: string;
  }[];
}
export function NavMain({
  items,
}: {
  items:NavMainItem[];
}) {
  const { t } = useTranslation();
  const location: Location = useLocation();
  // const {setOpen} = useSidebar();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{t("platform")}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <Link 
                 to={item.url}>
                  <SidebarMenuButton
                    className={`${location.pathname.includes(item.url) ? "text-primary  hover:text-primary" : ""} cursor-pointer`}
                    tooltip={item.title}
                  >
                    {item.icon && <item.icon />}
                    <span>{t(item.title)}</span>
                    {item.items?.length && (
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    )}
                  </SidebarMenuButton>
                </Link>
              </CollapsibleTrigger>
              {item.items?.length && (
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.items?.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton
                          className={`${location.pathname.includes(subItem.url) ? "text-primary  hover:text-primary" : ""}`}
                          asChild
                        >
                          <Link to={subItem.url}>
                            <span>{t(subItem.title)}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              )}
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
