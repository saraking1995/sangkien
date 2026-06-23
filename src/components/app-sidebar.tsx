import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Drone,
  Calculator,
  History,
  Search,
  Bookmark,
  Boxes,
  BookText,
  Scale,
  Settings,
  Skull,
  Flame,
  Car,
  Shield,
} from "lucide-react";
import { toast } from "sonner";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const mainNav = [
  { title: "Tổng quan", url: "/", icon: LayoutDashboard },
  { title: "Công cụ tính bay", url: "/flight-planner", icon: Calculator },
  { title: "Lịch sử phiên", url: "/history", icon: History },
  { title: "Tìm kiếm", url: "/search", icon: Search },
  { title: "Đã đánh dấu", url: "/bookmarks", icon: Bookmark },
];

const moduleNav = [
  { title: "Quy trình chung", url: "/module/module_general", icon: Drone },
  { title: "Hiện trường Chết người", url: "#death", icon: Skull, pending: true },
  { title: "Cháy - Nổ", url: "#fire", icon: Flame, pending: true },
  { title: "Tai nạn giao thông", url: "#traffic", icon: Car, pending: true },
  { title: "Trộm cắp tài sản", url: "#property", icon: Shield, pending: true },
];

const refNav = [
  { title: "Thiết bị chuẩn", url: "/equipment", icon: Boxes },
  { title: "Thuật ngữ", url: "/glossary", icon: BookText },
  { title: "Pháp lý", url: "/legal", icon: Scale },
  { title: "Cài đặt", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const currentPath = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (path: string) =>
    path === "/" ? currentPath === "/" : currentPath.startsWith(path);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2 px-2 py-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <Drone className="h-5 w-5" />
          </span>
          {!collapsed && (
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold text-sidebar-foreground">
                Flycam KTHS
              </span>
              <span className="text-[11px] text-sidebar-foreground/60">
                SCENE 3D
              </span>
            </span>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Công cụ</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Hướng dẫn quy trình bay</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {moduleNav.map((item) =>
                item.pending ? (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      onClick={() => toast("Đang phát triển. Vui lòng truy cập lại sau")}
                      className="flex items-center gap-2"
                    >
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ) : (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                      <Link to={item.url} className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span>{item.title}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Tra cứu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {refNav.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
