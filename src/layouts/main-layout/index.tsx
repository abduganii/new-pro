import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, Outlet, useLocation } from "react-router-dom";

import { AppSidebar } from "@/components/app-sidebar";
import LanguageSelector from "@/components/language-selector";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { ThemeProvider } from "@/providers/ThemeProvider";

function SidebarLogic() {
  const { setOpen } = useSidebar();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.startsWith("/chats")) {
      setOpen(false);
    } else {
      setOpen(true);
    }
  }, [location.pathname, setOpen]);

  return null;
}

export default function MainLayout() {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter((seg) => seg);
  const { t } = useTranslation();
  const backendUrl = localStorage.getItem("backendUrl");

  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <SidebarProvider  >
        <SidebarLogic />
        <AppSidebar />
        <SidebarInset>
          {location.pathname == "/api-documentation" ? (
            <iframe
              src={backendUrl + "/api-swagger"}
              className="w-full h-screen  border rounded"
            />
          ) : (
            <>
              <header className="flex h-16 sticky top-0 z-10 bg-sidebar text-sidebar-foreground shrink-0 pr-10 border-border border-b items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                <div className="flex items-center  mr-auto  gap-2 px-4">
                  <SidebarTrigger className="-ml-1" />
                  <Separator orientation="vertical" className="mr-2 h-4" />
                  {pathSegments?.length > 0 && (
                    <Breadcrumb>
                      <BreadcrumbList>
                        {pathSegments.map((segment, index) => {
                          const isLast = index === pathSegments.length - 1;
                          const fullPath = `/${pathSegments.slice(0, index + 1).join("/")}`;
                          return (
                            <BreadcrumbItem key={fullPath}>
                              {!isLast && !Number(segment) ? (
                                <>
                                  {index !== 0 && <BreadcrumbSeparator />}
                                  <BreadcrumbLink asChild>
                                    <Link to={fullPath}>
                                      {decodeURIComponent(t(segment))}
                                    </Link>
                                  </BreadcrumbLink>
                                </>
                              ) : (
                                <>
                                  {index !== 0 && <BreadcrumbSeparator />}
                                  <BreadcrumbPage>
                                    {decodeURIComponent(t(segment))}
                                  </BreadcrumbPage>
                                </>
                              )}
                            </BreadcrumbItem>
                          );
                        })}
                      </BreadcrumbList>
                    </Breadcrumb>
                  )}
                </div>
                <ModeToggle />
                <LanguageSelector />
              </header>
              <Outlet />
            </>
          )}
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider>
  );
}
