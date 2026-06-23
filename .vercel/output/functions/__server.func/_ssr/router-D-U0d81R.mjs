import { r as __toESM } from "../_runtime.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as Slot, P as require_jsx_runtime, a as Overlay2, c as Title2, d as DialogClose, f as DialogContent, g as DialogTitle, h as DialogPortal, i as Description2, l as Trigger2, m as DialogOverlay, n as Cancel, o as Portal2, p as DialogDescription, r as Content2, s as Root2, t as Action, u as Dialog } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { a as useRouterState, c as Outlet, d as Link, f as useNavigate, i as HeadContent, l as createFileRoute, m as notFound, p as useRouter, r as Scripts, s as createRouter, u as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as CirclePlay, B as Calculator, C as History, D as Drone, E as Flame, F as ChevronDown, G as ArrowUpFromLine, H as Bookmark, I as Check, K as ArrowRight, L as Car, M as ChevronUp, N as ChevronRight, O as Copy, P as ChevronLeft, R as Camera, S as LayoutDashboard, T as Grid3x3, U as BookmarkCheck, V as Boxes, W as BookText, _ as Ruler, a as Trash2, b as MapPin, c as Skull, d as ShieldCheck, f as ShieldAlert, g as Save, h as Scale, i as TriangleAlert, j as CircleCheck, k as Clock, l as Sigma, m as Search, n as Wrench, o as Sun, p as Settings, q as ArrowLeft, r as Type, s as SquareCheckBig, t as X, u as Shield, v as PanelLeft, w as HardDrive, x as ListChecks, y as Moon, z as Calendar } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Root } from "../_libs/radix-ui__react-separator.mjs";
import { n as CheckboxIndicator, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select+[...].mjs";
import { a as Trigger, i as Root3, n as Portal, r as Provider, t as Content2$1 } from "../_libs/radix-ui__react-tooltip.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { n as Root$1, t as Indicator } from "../_libs/radix-ui__react-progress.mjs";
import { t as Root$2 } from "../_libs/radix-ui__react-label.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-D-U0d81R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BA49DEHp.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var SettingsContext$1 = (0, import_react.createContext)(null);
var THEME_KEY = "dpk:theme";
var FONT_KEY = "dpk:fontScale";
var fontScaleValue = {
	normal: "16px",
	large: "18px",
	xlarge: "20px"
};
function SettingsProvider({ children }) {
	const [theme, setThemeState] = (0, import_react.useState)("light");
	const [fontScale, setFontScaleState] = (0, import_react.useState)("normal");
	(0, import_react.useEffect)(() => {
		const t = localStorage.getItem(THEME_KEY) || "light";
		const f = localStorage.getItem(FONT_KEY) || "normal";
		setThemeState(t);
		setFontScaleState(f);
	}, []);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		root.classList.toggle("dark", theme === "dark");
		root.style.fontSize = fontScaleValue[fontScale];
	}, [theme, fontScale]);
	const setTheme = (t) => {
		setThemeState(t);
		localStorage.setItem(THEME_KEY, t);
	};
	const setFontScale = (f) => {
		setFontScaleState(f);
		localStorage.setItem(FONT_KEY, f);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsContext$1.Provider, {
		value: {
			theme,
			fontScale,
			setTheme,
			setFontScale
		},
		children
	});
}
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
	const [isMobile, setIsMobile] = import_react.useState(void 0);
	import_react.useEffect(() => {
		const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		};
		mql.addEventListener("change", onChange);
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return !!isMobile;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var Separator = import_react.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	decorative,
	orientation,
	className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className),
	...props
}));
Separator.displayName = Root.displayName;
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
function Skeleton({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("animate-pulse rounded-md bg-primary/10", className),
		...props
	});
}
var TooltipProvider = Provider;
var Tooltip = Root3;
var TooltipTrigger = Trigger;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2$1, {
	ref,
	sideOffset,
	className: cn("z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)", className),
	...props
}) }));
TooltipContent.displayName = Content2$1.displayName;
var SIDEBAR_COOKIE_NAME = "sidebar_state";
var SIDEBAR_COOKIE_MAX_AGE = 3600 * 24 * 7;
var SIDEBAR_WIDTH = "16rem";
var SIDEBAR_WIDTH_MOBILE = "18rem";
var SIDEBAR_WIDTH_ICON = "3rem";
var SIDEBAR_KEYBOARD_SHORTCUT = "b";
var SidebarContext = import_react.createContext(null);
function useSidebar() {
	const context = import_react.useContext(SidebarContext);
	if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
	return context;
}
var SidebarProvider = import_react.forwardRef(({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }, ref) => {
	const isMobile = useIsMobile();
	const [openMobile, setOpenMobile] = import_react.useState(false);
	const [_open, _setOpen] = import_react.useState(defaultOpen);
	const open = openProp ?? _open;
	const setOpen = import_react.useCallback((value) => {
		const openState = typeof value === "function" ? value(open) : value;
		if (setOpenProp) setOpenProp(openState);
		else _setOpen(openState);
		document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
	}, [setOpenProp, open]);
	const toggleSidebar = import_react.useCallback(() => {
		return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
	}, [
		isMobile,
		setOpen,
		setOpenMobile
	]);
	import_react.useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
				event.preventDefault();
				toggleSidebar();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [toggleSidebar]);
	const state = open ? "expanded" : "collapsed";
	const contextValue = import_react.useMemo(() => ({
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		setOpenMobile,
		toggleSidebar
	}), [
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		setOpenMobile,
		toggleSidebar
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContext.Provider, {
		value: contextValue,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, {
			delayDuration: 0,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					"--sidebar-width": SIDEBAR_WIDTH,
					"--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
					...style
				},
				className: cn("group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar", className),
				ref,
				...props,
				children
			})
		})
	});
});
SidebarProvider.displayName = "SidebarProvider";
var Sidebar = import_react.forwardRef(({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }, ref) => {
	const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
	if (collapsible === "none") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground", className),
		ref,
		...props,
		children
	});
	if (isMobile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: openMobile,
		onOpenChange: setOpenMobile,
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			"data-sidebar": "sidebar",
			"data-mobile": "true",
			className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
			style: { "--sidebar-width": SIDEBAR_WIDTH_MOBILE },
			side,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "sr-only",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Sidebar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Displays the mobile sidebar." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-full w-full flex-col",
				children
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "group peer hidden text-sidebar-foreground md:block",
		"data-state": state,
		"data-collapsible": state === "collapsed" ? collapsible : "",
		"data-variant": variant,
		"data-side": side,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", variant === "floating" || variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex", side === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", variant === "floating" || variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", className),
			...props,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-sidebar": "sidebar",
				className: "flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow",
				children
			})
		})]
	});
});
Sidebar.displayName = "Sidebar";
var SidebarTrigger = import_react.forwardRef(({ className, onClick, ...props }, ref) => {
	const { toggleSidebar } = useSidebar();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		ref,
		"data-sidebar": "trigger",
		variant: "ghost",
		size: "icon",
		className: cn("h-7 w-7", className),
		onClick: (event) => {
			onClick?.(event);
			toggleSidebar();
		},
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeft, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Toggle Sidebar"
		})]
	});
});
SidebarTrigger.displayName = "SidebarTrigger";
var SidebarRail = import_react.forwardRef(({ className, ...props }, ref) => {
	const { toggleSidebar } = useSidebar();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref,
		"data-sidebar": "rail",
		"aria-label": "Toggle Sidebar",
		tabIndex: -1,
		onClick: toggleSidebar,
		title: "Toggle Sidebar",
		className: cn("absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex", "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize", "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize", "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar", "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2", "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2", className),
		...props
	});
});
SidebarRail.displayName = "SidebarRail";
var SidebarInset = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		ref,
		className: cn("relative flex w-full flex-1 flex-col bg-background", "md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow", className),
		...props
	});
});
SidebarInset.displayName = "SidebarInset";
var SidebarInput = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		ref,
		"data-sidebar": "input",
		className: cn("h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring", className),
		...props
	});
});
SidebarInput.displayName = "SidebarInput";
var SidebarHeader = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "header",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
});
SidebarHeader.displayName = "SidebarHeader";
var SidebarFooter = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "footer",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
});
SidebarFooter.displayName = "SidebarFooter";
var SidebarSeparator = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {
		ref,
		"data-sidebar": "separator",
		className: cn("mx-2 w-auto bg-sidebar-border", className),
		...props
	});
});
SidebarSeparator.displayName = "SidebarSeparator";
var SidebarContent = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "content",
		className: cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", className),
		...props
	});
});
SidebarContent.displayName = "SidebarContent";
var SidebarGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "group",
		className: cn("relative flex w-full min-w-0 flex-col p-2", className),
		...props
	});
});
SidebarGroup.displayName = "SidebarGroup";
var SidebarGroupLabel = import_react.forwardRef(({ className, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "div", {
		ref,
		"data-sidebar": "group-label",
		className: cn("flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", className),
		...props
	});
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";
var SidebarGroupAction = import_react.forwardRef(({ className, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		ref,
		"data-sidebar": "group-action",
		className: cn("absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 after:md:hidden", "group-data-[collapsible=icon]:hidden", className),
		...props
	});
});
SidebarGroupAction.displayName = "SidebarGroupAction";
var SidebarGroupContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	"data-sidebar": "group-content",
	className: cn("w-full text-sm", className),
	...props
}));
SidebarGroupContent.displayName = "SidebarGroupContent";
var SidebarMenu = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	ref,
	"data-sidebar": "menu",
	className: cn("flex w-full min-w-0 flex-col gap-1", className),
	...props
}));
SidebarMenu.displayName = "SidebarMenu";
var SidebarMenuItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
	ref,
	"data-sidebar": "menu-item",
	className: cn("group/menu-item relative", className),
	...props
}));
SidebarMenuItem.displayName = "SidebarMenuItem";
var sidebarMenuButtonVariants = cva("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring cursor-pointer transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]"
		},
		size: {
			default: "h-8 text-sm",
			sm: "h-7 text-xs",
			lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var SidebarMenuButton = import_react.forwardRef(({ asChild = false, isActive = false, variant = "default", size = "default", tooltip, className, ...props }, ref) => {
	const Comp = asChild ? Slot : "button";
	const { isMobile, state } = useSidebar();
	const button = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, {
		ref,
		"data-sidebar": "menu-button",
		"data-size": size,
		"data-active": isActive,
		className: cn(sidebarMenuButtonVariants({
			variant,
			size
		}), className),
		...props
	});
	if (!tooltip) return button;
	if (typeof tooltip === "string") tooltip = { children: tooltip };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
		asChild: true,
		children: button
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
		side: "right",
		align: "center",
		hidden: state !== "collapsed" || isMobile,
		...tooltip
	})] });
});
SidebarMenuButton.displayName = "SidebarMenuButton";
var SidebarMenuAction = import_react.forwardRef(({ className, asChild = false, showOnHover = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		ref,
		"data-sidebar": "menu-action",
		className: cn("absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 after:md:hidden", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", showOnHover && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0", className),
		...props
	});
});
SidebarMenuAction.displayName = "SidebarMenuAction";
var SidebarMenuBadge = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	"data-sidebar": "menu-badge",
	className: cn("pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground", "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", className),
	...props
}));
SidebarMenuBadge.displayName = "SidebarMenuBadge";
var SidebarMenuSkeleton = import_react.forwardRef(({ className, showIcon = false, ...props }, ref) => {
	const width = import_react.useMemo(() => {
		return `${Math.floor(Math.random() * 40) + 50}%`;
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		"data-sidebar": "menu-skeleton",
		className: cn("flex h-8 items-center gap-2 rounded-md px-2", className),
		...props,
		children: [showIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
			className: "size-4 rounded-md",
			"data-sidebar": "menu-skeleton-icon"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
			className: "h-4 max-w-(--skeleton-width) flex-1",
			"data-sidebar": "menu-skeleton-text",
			style: { "--skeleton-width": width }
		})]
	});
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";
var SidebarMenuSub = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	ref,
	"data-sidebar": "menu-sub",
	className: cn("mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5", "group-data-[collapsible=icon]:hidden", className),
	...props
}));
SidebarMenuSub.displayName = "SidebarMenuSub";
var SidebarMenuSubItem = import_react.forwardRef(({ ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
	ref,
	...props
}));
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";
var SidebarMenuSubButton = import_react.forwardRef(({ asChild = false, size = "md", isActive, className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "a", {
		ref,
		"data-sidebar": "menu-sub-button",
		"data-size": size,
		"data-active": isActive,
		className: cn("flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground", "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground", size === "sm" && "text-xs", size === "md" && "text-sm", "group-data-[collapsible=icon]:hidden", className),
		...props
	});
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";
var mainNav = [
	{
		title: "Tổng quan",
		url: "/",
		icon: LayoutDashboard
	},
	{
		title: "Công cụ tính bay",
		url: "/flight-planner",
		icon: Calculator
	},
	{
		title: "Lịch sử phiên",
		url: "/history",
		icon: History
	},
	{
		title: "Tìm kiếm",
		url: "/search",
		icon: Search
	},
	{
		title: "Đã đánh dấu",
		url: "/bookmarks",
		icon: Bookmark
	}
];
var moduleNav = [
	{
		title: "Quy trình chung",
		url: "/module/module_general",
		icon: Drone
	},
	{
		title: "Hiện trường Chết người",
		url: "#death",
		icon: Skull,
		pending: true
	},
	{
		title: "Cháy - Nổ",
		url: "#fire",
		icon: Flame,
		pending: true
	},
	{
		title: "Tai nạn giao thông",
		url: "#traffic",
		icon: Car,
		pending: true
	},
	{
		title: "Trộm cắp tài sản",
		url: "#property",
		icon: Shield,
		pending: true
	}
];
var refNav = [
	{
		title: "Thiết bị chuẩn",
		url: "/equipment",
		icon: Boxes
	},
	{
		title: "Thuật ngữ",
		url: "/glossary",
		icon: BookText
	},
	{
		title: "Pháp lý",
		url: "/legal",
		icon: Scale
	},
	{
		title: "Cài đặt",
		url: "/settings",
		icon: Settings
	}
];
function AppSidebar() {
	const { state } = useSidebar();
	const collapsed = state === "collapsed";
	const currentPath = useRouterState({ select: (r) => r.location.pathname });
	const isActive = (path) => path === "/" ? currentPath === "/" : currentPath.startsWith(path);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sidebar, {
		collapsible: "icon",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarHeader, {
			className: "border-b border-sidebar-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "flex items-center gap-2 px-2 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drone, { className: "h-5 w-5" })
				}), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex flex-col leading-tight",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-sm font-bold text-sidebar-foreground",
						children: "Flycam KTHS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] text-sidebar-foreground/60",
						children: "SCENE 3D"
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarGroup, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupLabel, { children: "Công cụ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenu, { children: mainNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuButton, {
				asChild: true,
				isActive: isActive(item.url),
				tooltip: item.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.url,
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
				})
			}) }, item.url)) }) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarGroup, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupLabel, { children: "Hướng dẫn quy trình bay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenu, { children: moduleNav.map((item) => item.pending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarMenuButton, {
				tooltip: item.title,
				onClick: () => toast("Đang phát triển. Vui lòng truy cập lại sau"),
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
			}) }, item.url) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuButton, {
				asChild: true,
				isActive: isActive(item.url),
				tooltip: item.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.url,
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
				})
			}) }, item.url)) }) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarGroup, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupLabel, { children: "Tra cứu" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenu, { children: refNav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuButton, {
				asChild: true,
				isActive: isActive(item.url),
				tooltip: item.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.url,
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4" }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
				})
			}) }, item.url)) }) })] })
		] })]
	});
}
var SettingsContext = (0, import_react.createContext)(null);
function useSettings() {
	const ctx = (0, import_react.useContext)(SettingsContext);
	if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
	return ctx;
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function HeaderBar() {
	const { theme, setTheme } = useSettings();
	const navigate = useNavigate();
	const [q, setQ] = (0, import_react.useState)("");
	const submit = (e) => {
		e.preventDefault();
		navigate({
			to: "/search",
			search: { q }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-card/95 px-2 backdrop-blur supports-[backdrop-filter]:bg-card/80 sm:px-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarTrigger, { className: "h-10 w-10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "relative ml-auto w-full max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Tìm GSD, overlap, GCP…",
					className: "h-10 pl-9",
					"aria-label": "Tìm kiếm"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "icon",
				className: "h-10 w-10 shrink-0",
				onClick: () => setTheme(theme === "dark" ? "light" : "dark"),
				"aria-label": "Đổi chế độ sáng/tối",
				children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-5 w-5" })
			})
		]
	});
}
function AppLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen w-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSidebar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderBar, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "flex-1",
					children
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "border-t px-4 py-4 text-center text-xs text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Tài liệu tham khảo ·",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/legal",
							className: "underline underline-offset-2 hover:text-foreground",
							children: "Miễn trừ trách nhiệm"
						})
					] })
				})
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
		position: "top-center",
		richColors: true
	})] });
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$11 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Drone Photogrammetry KTHS — Sổ tay dựng mô hình 3D hiện trường" },
			{
				name: "description",
				content: "Sổ tay hướng dẫn quy trình bay drone & photogrammetry dựng mô hình 3D hiện trường cho cán bộ Kỹ thuật hình sự: checklist tương tác + công cụ tính tham số bay."
			},
			{
				name: "author",
				content: "KTHS"
			},
			{
				name: "theme-color",
				content: "#0f1b3d"
			},
			{
				property: "og:title",
				content: "Drone Photogrammetry KTHS"
			},
			{
				property: "og:description",
				content: "Hướng dẫn quy trình drone photogrammetry dựng mô hình 3D hiện trường + checklist + công cụ tính tham số bay."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$11.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) })
	});
}
var PREFIX = "dpk:";
var SESSIONS_KEY = `${PREFIX}sessions`;
var BOOKMARKS_KEY = `${PREFIX}bookmarks`;
function read(key, fallback) {
	if (typeof window === "undefined") return fallback;
	try {
		const raw = window.localStorage.getItem(key);
		return raw ? JSON.parse(raw) : fallback;
	} catch {
		return fallback;
	}
}
function write(key, value) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(key, JSON.stringify(value));
	} catch {}
}
function getSessions() {
	return read(SESSIONS_KEY, []).sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
}
function saveSession(session) {
	const all = read(SESSIONS_KEY, []);
	const idx = all.findIndex((s) => s.sessionId === session.sessionId);
	const next = {
		...session,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (idx >= 0) all[idx] = next;
	else all.push(next);
	write(SESSIONS_KEY, all);
}
function deleteSession(id) {
	write(SESSIONS_KEY, read(SESSIONS_KEY, []).filter((s) => s.sessionId !== id));
}
function clearAllData() {
	if (typeof window === "undefined") return;
	Object.keys(window.localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => window.localStorage.removeItem(k));
}
function getBookmarks() {
	return read(BOOKMARKS_KEY, []);
}
function isBookmarked(id) {
	return getBookmarks().includes(id);
}
function toggleBookmark(id) {
	const all = getBookmarks();
	const exists = all.includes(id);
	write(BOOKMARKS_KEY, exists ? all.filter((x) => x !== id) : [...all, id]);
	return !exists;
}
function uid() {
	return "s_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}
function PageHeader({ title, description, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-start justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-bold tracking-tight sm:text-3xl",
				children: title
			}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 max-w-2xl text-sm text-muted-foreground",
				children: description
			})]
		}), children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex shrink-0 items-center gap-2",
			children
		})]
	});
}
var Card = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("rounded-xl border bg-card text-card-foreground shadow", className),
	...props
}));
Card.displayName = "Card";
var CardHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("flex flex-col space-y-1.5 p-6", className),
	...props
}));
CardHeader.displayName = "CardHeader";
var CardTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("font-semibold leading-none tracking-tight", className),
	...props
}));
CardTitle.displayName = "CardTitle";
var CardDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
CardDescription.displayName = "CardDescription";
var CardContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("p-6 pt-0", className),
	...props
}));
CardContent.displayName = "CardContent";
var CardFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("flex items-center p-6 pt-0", className),
	...props
}));
CardFooter.displayName = "CardFooter";
var AlertDialog = Root2;
var AlertDialogTrigger = Trigger2;
var AlertDialogPortal = Portal2;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay2, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = Overlay2.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = Content2.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title2, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = Title2.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description2, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = Description2.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = Action.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cancel, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = Cancel.displayName;
var Route$10 = createFileRoute("/settings")({
	head: () => ({ meta: [{ title: "Cài đặt — SCENE 3D KTHS" }, {
		name: "description",
		content: "Tùy chỉnh giao diện, cỡ chữ và quản lý dữ liệu trên thiết bị."
	}] }),
	component: SettingsPage
});
var fontOptions = [
	{
		value: "normal",
		label: "Bình thường"
	},
	{
		value: "large",
		label: "Lớn"
	},
	{
		value: "xlarge",
		label: "Rất lớn"
	}
];
function SettingsPage() {
	const { theme, setTheme, fontScale, setFontScale } = useSettings();
	const [cleared, setCleared] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl space-y-6 px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Cài đặt",
				description: "Tùy chỉnh giao diện và dữ liệu cục bộ."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-base font-semibold",
					children: "Giao diện"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: "Chế độ hiển thị"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Sáng giúp đọc ngoài nắng; tối tiết kiệm pin."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: theme === "light" ? "default" : "outline",
							className: "h-11",
							onClick: () => setTheme("light"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4" }), " Sáng"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: theme === "dark" ? "default" : "outline",
							className: "h-11",
							onClick: () => setTheme("dark"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" }), " Tối"]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 font-display text-base font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, { className: "h-4 w-4" }), " Cỡ chữ"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Tăng cỡ chữ để dễ đọc ngoài hiện trường."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: fontOptions.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: fontScale === o.value ? "default" : "outline",
							className: "h-11",
							onClick: () => setFontScale(o.value),
							children: o.label
						}, o.value))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-success/30 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-display text-base font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-success" }), " Bảo mật dữ liệu"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Toàn bộ checklist, ghi chú và bookmark chỉ lưu trên thiết bị này (localStorage), không gửi lên máy chủ."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-destructive/30 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold text-destructive",
						children: "Xóa dữ liệu"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Xóa toàn bộ phiên checklist, ghi chú và bookmark khỏi thiết bị. Không thể hoàn tác."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "destructive",
							className: "mt-3 h-11",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), " Xóa toàn bộ dữ liệu"]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Xóa toàn bộ dữ liệu?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Hành động này sẽ xóa vĩnh viễn mọi phiên checklist, ghi chú và bookmark trên thiết bị này." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Hủy" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						onClick: () => {
							clearAllData();
							setCleared(true);
							toast.success("Đã xóa toàn bộ dữ liệu");
						},
						children: "Xóa"
					})] })] })] }),
					cleared && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-success",
						children: "Đã xóa dữ liệu cục bộ."
					})
				]
			})
		]
	});
}
var modules = [{
	id: "module_general",
	title: "Quy trình xử lý hiện trường 3D",
	sceneType: "general",
	icon: "Drone",
	color: "scene-general",
	summary: "Quy trình 12 bước chuẩn từ đánh giá hiện trường, lập kế hoạch bay, đặt bia tiêu điểm GCP, bay chụp ảnh hiện trường đến xử lý ảnh và xuất mô hình 3D.",
	safetyWarnings: ["An toàn bay: kiểm tra không phận, vật cản, thời tiết, pin trước mỗi chuyến bay.", "Cố định hiện trường (đánh dấu vật chứng, giăng dây) trước khi Flycam cất cánh để tránh xáo trộn."],
	recommendation: {
		altitude: "Tùy loại hiện trường (10 – 100 m)",
		pattern: "Grid",
		oblique: "Nadir + Topview 90°"
	},
	legalRefs: [
		"uav",
		"scene",
		"custody"
	],
	sections: [
		{
			id: "sec_general_plan",
			title: "Chuẩn bị & Lập kế hoạch",
			order: 1,
			steps: [
				{
					id: "step_g1",
					title: "Bước 1 — Đánh giá hiện trường & xác định yêu cầu",
					purpose: "Xác định phạm vi khu vực cần chụp, điều kiện môi trường.",
					actions: [
						"Đi bộ quan sát tổng thể; ước lượng diện tích.",
						"Xác định vị trí đặt bia tiêu điểm GCP.",
						"Ghi nhận vật cản (cây, cột điện, dây điện, nhà cao tầng)."
					],
					checklist: [
						{
							id: "chk_g1_1",
							label: "Đã xác định ranh giới khu vực chụp",
							required: true
						},
						{
							id: "chk_g1_2",
							label: "Đã ghi nhận vật cản nguy hiểm (dây điện, cây cao, cột)"
						},
						{
							id: "chk_g1_3",
							label: "Đã kiểm tra điều kiện ánh sáng, thời tiết"
						}
					]
				},
				{
					id: "step_g2",
					title: "Bước 2 — Lập kế hoạch bay (Flight Planning)",
					purpose: "Tính toán tham số bay tối ưu, lập đường bay tự động.",
					actions: [
						"Chọn kiểu bay (grid/circle/double grid).",
						"Thiết lập độ chồng lấp ảnh (overlap); xác định hướng bay.",
						"Kiểm tra thời lượng pin; tính thời gian bay ước tính."
					],
					checklist: [
						{
							id: "chk_g2_1",
							label: "Đã chọn kiểu bay phù hợp (grid/circle/double grid)",
							required: true
						},
						{
							id: "chk_g2_2",
							label: "Đã thiết lập overlap tối thiểu 75%",
							required: true
						},
						{
							id: "chk_g2_3",
							label: "Đã kiểm tra pin đủ thời gian bay + 30% pin dự phòng",
							required: true
						},
						{
							id: "chk_g2_4",
							label: "Đã lưu kế hoạch bay"
						}
					]
				},
				{
					id: "step_g3",
					title: "Bước 3 — Chuẩn bị & đặt GCP (Ground Control Points)",
					purpose: "Tạo điểm tham chiếu tọa độ chính xác cho mô hình 3D.",
					actions: ["Đặt tối thiểu 3 GCP rải đều (mỗi góc + 1 trung tâm).", "GCP làm bằng bạt hoặc giấy là bia tiêu điểm trắng/đen ≥ 30×30 cm."],
					tools: ["Bia tiêu điểm"],
					commonMistakes: ["Đặt quá ít GCP (<3)", "GCP không rải đều"],
					checklist: [{
						id: "chk_g3_1",
						label: "Đã đặt tối thiểu 3 GCP rải đều",
						required: true
					}, {
						id: "chk_g3_2",
						label: "GCP không bị che khuất trong ảnh Flycam chụp được"
					}]
				},
				{
					id: "step_g4",
					title: "Bước 4 — Kiểm tra an toàn & không phận",
					purpose: "Đảm bảo chuyến bay an toàn, hợp pháp.",
					actions: [
						"Kiểm tra quy định không phận địa phương (khu vực cấm/hạn chế bay).",
						"Kiểm tra thời tiết (gió ≤ 8 m/s, không mưa, tầm nhìn tốt).",
						"Kiểm tra Flycam (cánh quạt, pin, cảm biến, GPS lock, chống rung).",
						"Kiểm tra khu vực cất/hạ cánh."
					],
					tools: ["App kiểm tra không phận (https://cambay.mod.gov.vn/)", "Đèn báo drone"],
					commonMistakes: [
						"Bay khi gió mạnh → ảnh rung, mờ",
						"Không kiểm tra không phận → vi phạm an toàn bay",
						"Pin yếu → drone rơi"
					],
					checklist: [
						{
							id: "chk_g4_1",
							label: "Đã kiểm tra không phận — không có hạn chế",
							required: true
						},
						{
							id: "chk_g4_2",
							label: "Đã kiểm tra thời tiết: gió ≤ 8 m/s, không mưa",
							required: true
						},
						{
							id: "chk_g4_3",
							label: "Đã kiểm tra Flycam: pin, cánh quạt, cảm biến, GPS, compass",
							required: true
						},
						{
							id: "chk_g4_4",
							label: "Đã xác định khu vực cất/hạ cánh an toàn"
						}
					]
				}
			]
		},
		{
			id: "sec_general_capture",
			title: "Bay chụp tại hiện trường",
			order: 2,
			steps: [
				{
					id: "step_g5",
					title: "Bước 5 — Thiết lập thông số camera",
					purpose: "Cấu hình camera drone để chụp ảnh tối ưu cho dựng lại hiện trường 3D.",
					actions: [
						"Chọn chế độ chụp Manual (M) hoặc Auto.",
						"ISO thấp nhất có thể (100-400).",
						"Khẩu độ f/4-f/5.6; tốc độ màn trập ≥ 1/500s.",
						"Lấy nét cố định; chụp RAW + JPG; cân bằng trắng cố định."
					],
					commonMistakes: [
						"Auto ISO → noise cao",
						"Tốc độ quá chậm → motion blur",
						"Auto white balance → màu không đồng nhất"
					],
					checklist: [
						{
							id: "chk_g5_1",
							label: "Đã chuyển camera sang chế độ Manual hoặc chụp Auto",
							required: true
						},
						{
							id: "chk_g5_2",
							label: "ISO cố định ≤ 400"
						},
						{
							id: "chk_g5_3",
							label: "Tốc độ màn trập ≥ 1/500s",
							required: true
						},
						{
							id: "chk_g5_4",
							label: "Lấy nét cố định (vô cực hoặc manual focus)"
						},
						{
							id: "chk_g5_5",
							label: "Cân bằng trắng cố định"
						},
						{
							id: "chk_g5_6",
							label: "Chụp RAW + JPG"
						}
					]
				},
				{
					id: "step_g6",
					title: "Bước 6 — Thực hiện quá trình bay chụp",
					purpose: "Thu thập bộ ảnh phủ kín toàn bộ hiện trường.",
					actions: [
						"Cất cánh → xác định điểm bắt đầu → giám sát.",
						"Theo dõi số ảnh, pin, tín hiệu.",
						"Chụp bổ sung ảnh xiên thủ công sau mission; hạ cánh an toàn."
					],
					commonMistakes: ["Rời mắt khỏi drone → mất kiểm soát", "Không kiểm tra ảnh giữa chừng"],
					checklist: [
						{
							id: "chk_g6_1",
							label: "Duy trì tầm nhìn trực tiếp với drone",
							required: true
						},
						{
							id: "chk_g6_2",
							label: "Bay và chụp từng ảnh theo lộ trình đã lên kế hoạch"
						},
						{
							id: "chk_g6_3",
							label: "Đã kiểm tra nhanh 2-3 ảnh không bị mờ/sai sáng"
						},
						{
							id: "chk_g6_4",
							label: "Drone đã hạ cánh an toàn"
						}
					]
				},
				{
					id: "step_g7",
					title: "Bước 7 — Kiểm tra chất lượng ảnh tại hiện trường",
					purpose: "Xác nhận bộ ảnh đủ chất lượng trước khi rời hiện trường.",
					actions: [
						"Mở ảnh trên máy tính bảng/laptop; kiểm tra độ sắc nét (zoom 100%).",
						"Kiểm tra độ phủ (không có lỗ hổng vùng không chụp).",
						"Kiểm tra độ sáng đồng đều; GCP xuất hiện rõ.",
						"Nếu thiếu → bay bổ sung ngay."
					],
					commonMistakes: ["Không kiểm tra tại chỗ → về phát hiện thiếu ảnh, phải quay lại hiện trường (có thể đã bị thay đổi)"],
					checklist: [
						{
							id: "chk_g7_1",
							label: "Đã kiểm tra ≥ 10% số ảnh, phân bố đều",
							required: true
						},
						{
							id: "chk_g7_2",
							label: "Không có ảnh mờ, cháy sáng, quá tối"
						},
						{
							id: "chk_g7_3",
							label: "GCP xuất hiện rõ trong ảnh"
						},
						{
							id: "chk_g7_4",
							label: "Không có lỗ hổng vùng không được chụp"
						},
						{
							id: "chk_g7_5",
							label: "Nếu thiếu → đã bay bổ sung"
						}
					]
				}
			]
		},
		{
			id: "sec_general_process",
			title: "Xử lý & Xuất mô hình 3D",
			order: 3,
			steps: [
				{
					id: "step_g8",
					title: "Bước 8 — Nhập ảnh vào phần mềm Reality Capture",
					purpose: "Chuẩn bị dữ liệu đầu vào cho xử lý.",
					actions: [
						"Copy ảnh từ thẻ nhớ; sắp xếp theo cấu trúc (Ngày/Hiện trường/).",
						"KHÔNG chỉnh sửa ảnh gốc.",
						"Import ảnh vào phần mềm RealityCapture 3D."
					],
					tools: ["Máy tính mạnh (RAM ≥ 32 GB, GPU ≥ 8 GB VRAM)", "Phần mềm photogrammetry"],
					commonMistakes: ["Chỉnh sửa ảnh gốc → mất metadata", "Không import GCP → thiếu độ chính xác tuyệt đối"],
					checklist: [
						{
							id: "chk_g8_1",
							label: "Đã copy toàn bộ ảnh gốc, không chỉnh sửa",
							required: true
						},
						{
							id: "chk_g8_2",
							label: "Đã import ảnh vào phần mềm Reality Capture 3D"
						},
						{
							id: "chk_g8_4",
							label: "Đã kiểm tra metadata ảnh (GPS, focal length, sensor size)"
						}
					]
				},
				{
					id: "step_g9",
					title: "Bước 9 — Căn chỉnh ảnh (Align Photos)",
					purpose: "Xác định vị trí tương đối của các ảnh và tạo đám mây điểm.",
					actions: [
						"Chạy Align Photos chất lượng High; key point 40.000, tie point 4.000.",
						"Optimize Cameras; kiểm tra RMS reprojection error < 0.5 pixel.",
						"Lọc bỏ điểm nhiễu."
					],
					commonMistakes: ["Không gán GCP thủ công → mô hình nghiêng/sai tỷ lệ", "Không optimize sau gán GCP"],
					checklist: [
						{
							id: "chk_g9_1",
							label: "Align Photos hoàn tất, tỷ lệ ảnh căn chỉnh > 95%",
							required: true
						},
						{
							id: "chk_g9_2",
							label: "Đã gán GCP trên ≥ 5 ảnh cho mỗi điểm",
							required: true
						},
						{
							id: "chk_g9_3",
							label: "Đã Optimize Cameras"
						},
						{
							id: "chk_g9_4",
							label: "RMS reprojection error < 0.5 pixel"
						},
						{
							id: "chk_g9_5",
							label: "Đã lọc bỏ điểm bay lơ lửng (noise)"
						}
					]
				},
				{
					id: "step_g10",
					title: "Bước 10 — Tạo Dense Point Cloud & Mesh",
					purpose: "Tạo mô hình 3D chi tiết.",
					actions: [
						"Build Dense Cloud chất lượng High/Ultra; lọc outlier.",
						"Build Mesh (High, 5-10 triệu mặt).",
						"Build Texture (4096 hoặc 8192).",
						"Kiểm tra mô hình (xoay, zoom, phát hiện lỗi)."
					],
					processingTime: "30 phút → vài giờ tùy số ảnh và cấu hình máy.",
					checklist: [
						{
							id: "chk_g10_1",
							label: "Dense Cloud đã tạo, phủ kín khu vực",
							required: true
						},
						{
							id: "chk_g10_2",
							label: "Đã lọc bỏ điểm ngoại lai"
						},
						{
							id: "chk_g10_3",
							label: "Mesh không bị thủng lỗ lớn"
						},
						{
							id: "chk_g10_4",
							label: "Texture sắc nét, không bị nhòe"
						},
						{
							id: "chk_g10_5",
							label: "Mô hình 3D phản ánh đúng hiện trường"
						}
					]
				},
				{
					id: "step_g11",
					title: "Bước 11 — Xuất mô hình 3D & Lưu trữ dữ liệu",
					purpose: "Tạo hồ sơ đầu ra và lưu trữ an toàn.",
					actions: ["Xuất mô hình 3D (*.XYZ).", "Lưu toàn bộ dữ liệu vào ổ cứng ngoài."],
					checklist: [
						{
							id: "chk_g12_1",
							label: "Đã xuất mô hình 3D (tối thiểu OBJ + PLY)",
							required: true
						},
						{
							id: "chk_g12_2",
							label: "Đã xuất báo cáo tóm tắt (PDF)",
							required: true
						},
						{
							id: "chk_g12_3",
							label: "Đã lưu bộ ảnh gốc (RAW/JPG) + file project"
						}
					]
				},
				{
					id: "step_g12",
					title: "Bước 12 — Nhập file mô hình 3D vào phần mềm SCENE 3D",
					purpose: "Tạo hồ sơ đầu ra và lưu trữ an toàn.",
					actions: ["Nhập mô hình 3D (*.XYZ) vào SCENE.", "Xử lý dữ liệu và căn chỉnh thông số."],
					checklist: [
						{
							id: "chk_g12_1",
							label: "Đã nhập mô hình 3D vào phần mềm SCENE 3D",
							required: true
						},
						{
							id: "chk_g12_2",
							label: "Đã hoàn thiện mô hình 3D",
							required: true
						},
						{
							id: "chk_g12_3",
							label: "Đã đo đạc hiện trường"
						}
					]
				}
			]
		}
	]
}];
var moduleById = (id) => modules.find((m) => m.id === id);
var moduleBySceneType = (st) => modules.find((m) => m.sceneType === st);
var glossary = [
	{
		term: "Flycam / UAV",
		definition: "Unmanned Aerial Vehicle — Thiết bị bay không người lái."
	},
	{
		term: "DJI Air 2S",
		definition: "Thiết bị bay không người lái với camera 1\" CMOS 20 MP, cảm biến tránh vật cản 4 hướng, dùng cho photogrammetry hiện trường."
	},
	{
		term: "SfM",
		definition: "Structure from Motion — Kỹ thuật photogrammetry: từ ảnh chụp ước lượng cấu trúc 3D và vị trí camera."
	},
	{
		term: "MVS",
		definition: "Multi-View Stereo — Tạo đám mây điểm dày đặc từ nhiều ảnh đã căn chỉnh."
	},
	{
		term: "GSD",
		definition: "Ground Sampling Distance — Khoảng cách giữa 2 tâm điểm ảnh liền kề trên mặt đất (cm/pixel). GSD càng nhỏ, độ phân giải càng cao."
	},
	{
		term: "Overlap",
		definition: "Tỷ lệ (%) chồng lấn giữa các ảnh liền kề. Overlap trước (front) ≥ 75%; overlap cạnh (side) ≥ 65%."
	},
	{
		term: "Grid",
		definition: "Kiểu bay lưới — Flycam bay theo hàng ngang cách đều, chụp ảnh phủ toàn bộ khu vực với overlap trước/cạnh đều. Phù hợp cho địa hình bằng phẳng, diện tích lớn."
	},
	{
		term: "Circle / Orbit",
		definition: "Kiểu bay vòng tròn — Flycam bay vòng quanh đối tượng hoặc tâm điểm (bán kính cố định), chụp ảnh từ nhiều góc liên tục. Phù hợp cho đối tượng đơn lẻ, công trình, tháp, cột."
	},
	{
		term: "Double Grid",
		definition: "Kiểu bay lưới kép — Bay grid 2 lần với hướng vuông góc nhau (0° và 90°), tăng số ảnh và góc nhìn chéo. Độ chính xác mô hình 3D cao hơn grid đơn, phù hợp cho hiện trường phức tạp, đòi hỏi chi tiết."
	},
	{
		term: "Nadir",
		definition: "Ảnh chụp thẳng đứng từ trên xuống (góc 90° so với mặt đất)."
	},
	{
		term: "Oblique",
		definition: "Ảnh chụp xiên (góc 30-60° so với mặt đất) — cần thiết để tái tạo mặt đứng."
	},
	{
		term: "Point Cloud",
		definition: "Đám mây điểm — Tập hợp hàng triệu điểm 3D (X, Y, Z, màu RGB) tái tạo bề mặt."
	},
	{
		term: "Sparse Point Cloud",
		definition: "Đám mây điểm thưa — kết quả bước Align Photos."
	},
	{
		term: "Dense Point Cloud",
		definition: "Đám mây điểm dày đặc — kết quả bước MVS, dùng để tạo lưới."
	},
	{
		term: "Mesh",
		definition: "Lưới tam giác — Mô hình 3D bề mặt tạo từ đám mây điểm."
	},
	{
		term: "Texture",
		definition: "Kết cấu hình ảnh phủ lên lưới — cho mô hình 3D có màu sắc thực."
	},
	{
		term: "GCP",
		definition: "Ground Control Point — Điểm khống chế mặt đất, dùng để gán tọa độ chính xác cho mô hình."
	},
	{
		term: "RTK",
		definition: "Real-Time Kinematic — Định vị vệ tinh chính xác cao (≤ 2cm) bằng trạm gốc."
	},
	{
		term: "PPK",
		definition: "Post-Processing Kinematic — Định vị chính xác cao, xử lý sau (không cần kết nối thời gian thực)."
	},
	{
		term: "GNSS",
		definition: "Global Navigation Satellite System — Hệ thống định vị vệ tinh toàn cầu (GPS + GLONASS + Galileo + BeiDou)."
	},
	{
		term: "RMS Error",
		definition: "Root Mean Square Error — Sai số trung bình bậc hai, đánh giá độ chính xác căn chỉnh ảnh."
	},
	{
		term: "LAS / LAZ",
		definition: "Định dạng file lưu trữ point cloud chuẩn (LAS: không nén; LAZ: nén)."
	},
	{
		term: "OBJ / XYZ ",
		definition: "Các định dạng file mô hình 3D phổ biến."
	},
	{
		term: "KTHS",
		definition: "Kỹ thuật hình sự."
	},
	{
		term: "PCCC",
		definition: "Phòng cháy chữa cháy."
	},
	{
		term: "TNGT",
		definition: "Tai nạn giao thông."
	},
	{
		term: "DEM / DSM / DTM",
		definition: "Digital Elevation/Surface/Terrain Model — Mô hình số độ cao/bề mặt/địa hình."
	}
];
function normalize(s) {
	return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
}
function search(query) {
	const q = normalize(query);
	if (!q) return [];
	const results = [];
	for (const m of modules) {
		if (normalize(m.title + " " + m.summary).includes(q)) results.push({
			type: "Module",
			title: m.title,
			snippet: m.summary,
			to: "/module/$moduleId",
			params: { moduleId: m.id }
		});
		for (const sec of m.sections) for (const step of sec.steps) if (normalize([
			step.title,
			step.purpose ?? "",
			(step.actions ?? []).join(" ")
		].join(" ")).includes(q)) results.push({
			type: "Bước quy trình",
			title: step.title,
			snippet: step.purpose ?? m.title,
			to: "/module/$moduleId",
			params: { moduleId: m.id }
		});
	}
	for (const g of glossary) if (normalize(g.term + " " + g.definition).includes(q)) results.push({
		type: "Thuật ngữ",
		title: g.term,
		snippet: g.definition,
		to: "/glossary"
	});
	return results.slice(0, 40);
}
function highlight(text, query) {
	const q = normalize(query);
	if (!q) return [{
		text,
		hit: false
	}];
	const parts = [];
	const normText = normalize(text);
	let i = 0;
	while (i < text.length) {
		const idx = normText.indexOf(q, i);
		if (idx === -1) {
			parts.push({
				text: text.slice(i),
				hit: false
			});
			break;
		}
		if (idx > i) parts.push({
			text: text.slice(i, idx),
			hit: false
		});
		parts.push({
			text: text.slice(idx, idx + q.length),
			hit: true
		});
		i = idx + q.length;
	}
	return parts;
}
var badgeVariants = cva("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
		secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
		destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
		outline: "text-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
var Route$9 = createFileRoute("/search")({
	validateSearch: (s) => ({ q: typeof s.q === "string" ? s.q : void 0 }),
	head: () => ({ meta: [{ title: "Tìm kiếm — Drone Photogrammetry KTHS" }, {
		name: "description",
		content: "Tìm kiếm full-text trong sổ tay quy trình và thuật ngữ."
	}] }),
	component: SearchPage
});
function HighlightText({ text, q }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: highlight(text, q).map((p, i) => p.hit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mark", {
		className: "rounded bg-safety/40 px-0.5 text-foreground",
		children: p.text
	}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.text }, i)) });
}
function SearchPage() {
	const { q: initialQ } = Route$9.useSearch();
	const navigate = useNavigate();
	const [q, setQ] = (0, import_react.useState)(initialQ ?? "");
	const results = search(q);
	const onChange = (val) => {
		setQ(val);
		navigate({
			to: "/search",
			search: { q: val || void 0 },
			replace: true
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-6 px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Tìm kiếm",
				description: "Tra cứu quy trình, bước, và thuật ngữ chuyên ngành."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					autoFocus: true,
					value: q,
					onChange: (e) => onChange(e.target.value),
					placeholder: "VD: GSD, overlap, GCP, point cloud…",
					className: "h-12 pl-10 text-base"
				})]
			}),
			q && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					results.length,
					" kết quả cho “",
					q,
					"”"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [results.map((r, i) => {
					const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-4 transition hover:shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									className: "text-xs",
									children: r.type
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1.5 font-display font-semibold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightText, {
									text: r.title,
									q
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 line-clamp-2 text-sm text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightText, {
									text: r.snippet,
									q
								})
							})
						]
					});
					return r.params ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: r.to,
						params: r.params,
						children: content
					}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: r.to,
						children: content
					}, i);
				}), q && results.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "p-8 text-center text-muted-foreground",
					children: "Không tìm thấy kết quả phù hợp."
				})]
			})
		]
	});
}
var legalSections = [
	{
		id: "uav",
		title: "11.1 Quy định về thiết bị bay không người lái tại Việt Nam",
		items: [
			"Nghị định 288/2025/NĐ-CP về quản lý tàu bay không người lái và phương tiện bay khác",
			"Thông tư 35/2017/TT-BQP của Bộ Quốc phòng về quản lý hoạt động bay của tàu bay không người lái.",
			"Cần xin phép bay từ cơ quan có thẩm quyền (Bộ Quốc phòng, Cục Tác chiến) cho drone ≥ 250g hoặc bay trong khu vực hạn chế."
		]
	},
	{
		id: "scene",
		title: "11.2 Pháp lý về khám nghiệm hiện trường",
		items: ["Điều 201 Bộ luật Tố tụng Hình sự 2015 (sửa đổi, bổ sung 2021) — Điều về khám nghiệm hiện trường."]
	},
	{
		id: "iso",
		title: "11.4 Tiêu chuẩn quốc tế tham khảo",
		items: [
			"ISO 19130:2010 — Sensor and data model for imagery and gridded data.",
			"ASTM E2919-14 — Standard test method for evaluating the performance of 3D imaging systems.",
			"OSAC (Forensic Science Standards) — Best practice recommendations for 3D scene documentation."
		]
	}
];
var disclaimer = "Trang web được xây dựng cung cấp hướng dẫn tham khảo về quy trình kỹ thuật và vận hành thiết bị bay không người lái dùng cho lực lượng Kỹ thuật hình sự. Mọi thắc mắc về chuyên môn và pháp lý, vui lòng liên hệ đồng chí Thượng tá Nguyễn Đức Nghĩa - Đội trưởng.";
var Route$8 = createFileRoute("/legal")({
	head: () => ({ meta: [{ title: "Khung pháp lý & Miễn trừ — KTHS" }, {
		name: "description",
		content: "Khung pháp lý tham khảo về thiết bị bay, khám nghiệm hiện trường."
	}] }),
	component: LegalPage
});
function renderItem(text, i) {
	const parts = text.split(/(\[cần[^\]]*\])/g);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex gap-2 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: parts.map((p, j) => p.startsWith("[cần") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mx-0.5 rounded bg-safety/25 px-1 text-xs font-medium text-safety-foreground",
			children: p
		}, j) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p }, j)) })]
	}, i);
}
function LegalPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-6 px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Khung pháp lý",
				description: "Tài liệu tham khảo."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-safety/40 bg-safety/10 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm font-bold text-safety-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5 text-safety" }), " Miễn trừ trách nhiệm"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-foreground/90",
					children: disclaimer
				})]
			}),
			legalSections.map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-display text-base font-semibold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "h-4 w-4 text-primary" }),
						" ",
						sec.title
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: sec.items.map(renderItem)
				})]
			}, sec.id))
		]
	});
}
var sceneMeta = { general: {
	label: "Quy trình chung",
	short: "Chung",
	icon: Drone,
	colorVar: "var(--scene-general)",
	textClass: "text-scene-general",
	bgSoftClass: "bg-scene-general/10",
	borderClass: "border-scene-general/30"
} };
var Progress = import_react.forwardRef(({ className, value, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root$1, {
	ref,
	className: cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Indicator, {
		className: "h-full w-full flex-1 bg-primary transition-all",
		style: { transform: `translateX(-${100 - (value || 0)}%)` }
	})
}));
Progress.displayName = Root$1.displayName;
var Route$7 = createFileRoute("/history")({
	head: () => ({ meta: [{ title: "Lịch sử phiên checklist — Drone KTHS" }, {
		name: "description",
		content: "Xem lại và tiếp tục các phiên checklist đã lưu trên thiết bị."
	}] }),
	component: HistoryPage
});
function fmt(iso) {
	try {
		return new Date(iso).toLocaleString("vi-VN", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return iso;
	}
}
function HistoryPage() {
	const [sessions, setSessions] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setSessions(getSessions());
	}, []);
	const remove = (id) => {
		deleteSession(id);
		setSessions(getSessions());
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Lịch sử phiên checklist",
			description: "Các phiên được lưu tự động trên thiết bị này."
		}), sessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-10 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground",
				children: "Chưa có phiên nào."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: "Chọn loại hiện trường"
				})
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children: sessions.map((s) => {
				const meta = sceneMeta[s.sceneType];
				const Icon = meta?.icon ?? Clock;
				const total = Object.keys(s.items).length || 1;
				const done = Object.values(s.items).filter((i) => i.done).length;
				const pct = Math.round(done / total * 100);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${meta?.bgSoftClass ?? "bg-muted"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-5 w-5 ${meta?.textClass ?? "text-muted-foreground"}` })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display font-semibold",
											children: s.caseRef || "Không mã"
										}), s.status === "completed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
											className: "bg-success text-success-foreground hover:bg-success",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mr-1 h-3 w-3" }), " Hoàn thành"]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "outline",
											children: "Đang làm"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: s.moduleTitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3 w-3" }),
												" ",
												fmt(s.updatedAt)
											]
										}), s.location && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3" }),
												" ",
												s.location
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
											value: pct,
											className: "h-1.5 flex-1"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground",
											children: [
												done,
												"/",
												total
											]
										})]
									}),
									s.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 rounded bg-muted p-2 text-xs text-muted-foreground",
										children: s.notes
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "icon",
									className: "h-9 w-9",
									"aria-label": "Tiếp tục",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/checklist/$sceneType",
										params: { sceneType: s.sceneType },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "h-4 w-4" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									className: "h-9 w-9 text-destructive",
									"aria-label": "Xóa phiên",
									onClick: () => remove(s.sessionId),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							})
						]
					})
				}, s.sessionId);
			})
		})]
	});
}
var Route$6 = createFileRoute("/glossary")({
	head: () => ({ meta: [{ title: "Thuật ngữ — KTHS" }, {
		name: "description",
		content: "Tra cứu thuật ngữ và từ viết tắt chuyên ngành: GSD, overlap, GCP, point cloud, mesh…"
	}] }),
	component: GlossaryPage
});
function GlossaryPage() {
	const [q, setQ] = (0, import_react.useState)("");
	const filtered = (0, import_react.useMemo)(() => {
		const nq = normalize(q);
		if (!nq) return glossary;
		return glossary.filter((g) => normalize(g.term + " " + g.definition).includes(nq));
	}, [q]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-6 px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Thuật ngữ & từ viết tắt",
				description: "Khái niệm chuyên ngành."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Lọc thuật ngữ…",
					className: "h-11 pl-10"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [filtered.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display font-semibold text-primary",
						children: g.term
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: g.definition
					})]
				}, g.term)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "p-8 text-center text-muted-foreground",
					children: "Không có thuật ngữ phù hợp."
				})]
			})
		]
	});
}
var drones = [
	{
		id: "air2s",
		name: "DJI Air 2S",
		sensorWidthMm: 13.2,
		focalLengthMm: 8.38,
		imageWidthPx: 5472,
		imageHeightPx: 3648,
		sensorDesc: "1\" CMOS, 20 MP, tiêu cự tương đương 22mm, cảm biến tránh vật cản 4 hướng"
	},
	{
		id: "mavic3e",
		name: "DJI Mavic 3 Enterprise",
		sensorWidthMm: 17.3,
		focalLengthMm: 12.29,
		imageWidthPx: 5280,
		imageHeightPx: 3956,
		sensorDesc: "4/3 CMOS, 20 MP, tiêu cự tương đương 24mm"
	},
	{
		id: "phantom4rtk",
		name: "DJI Phantom 4 RTK",
		sensorWidthMm: 13.2,
		focalLengthMm: 8.8,
		imageWidthPx: 5472,
		imageHeightPx: 3648,
		sensorDesc: "1\" CMOS, 20 MP, RTK định vị ≤ 2cm"
	},
	{
		id: "matrice350p1",
		name: "DJI Matrice 350 RTK + Zenmuse P1",
		sensorWidthMm: 35.9,
		focalLengthMm: 35,
		imageWidthPx: 8192,
		imageHeightPx: 5460,
		sensorDesc: "Full-frame 45 MP, RTK/PPK"
	}
];
var droneById = (id) => drones.find((d) => d.id === id);
function computeFlight(d, input) {
	const gsdCm = d.sensorWidthMm * input.altitudeM * 100 / (d.focalLengthMm * d.imageWidthPx);
	const footprintWidthM = gsdCm * d.imageWidthPx / 100;
	const footprintHeightM = gsdCm * d.imageHeightPx / 100;
	const effW = footprintWidthM * (1 - input.overlapSide / 100);
	const effH = footprintHeightM * (1 - input.overlapFront / 100);
	const photoArea = Math.max(effW * effH, 1e-4);
	const estimatedPhotos = Math.ceil(input.areaM2 / photoArea * 1.1);
	const stripWidth = effW;
	const flightSeconds = Math.max(1, Math.ceil(Math.sqrt(input.areaM2) / stripWidth)) * Math.sqrt(input.areaM2) / Math.max(input.flightSpeedMs, .5);
	const estimatedDurationMin = Math.ceil(flightSeconds / 60 * 1.3);
	const storageGb = +(estimatedPhotos * 20 / 1024).toFixed(2);
	return {
		altitudeM: Math.round(input.altitudeM * 10) / 10,
		footprintWidthM: +footprintWidthM.toFixed(1),
		footprintHeightM: +footprintHeightM.toFixed(1),
		estimatedPhotos,
		estimatedDurationMin,
		storageGb
	};
}
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root$2, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Root$2.displayName;
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
var Route$5 = createFileRoute("/flight-planner")({
	head: () => ({ meta: [{ title: "Công cụ tính tham số bay" }, {
		name: "description",
		content: "Tính độ cao bay, số ảnh, thời gian bay và dung lượng từ GSD mục tiêu và thông số flycam (Air 2S, Mavic 3E, Phantom 4 RTK, Matrice 350)."
	}] }),
	component: FlightPlanner
});
function FlightPlanner() {
	const [droneId, setDroneId] = (0, import_react.useState)(drones[0].id);
	const [input, setInput] = (0, import_react.useState)({
		altitudeM: 30,
		overlapFront: 80,
		overlapSide: 70,
		flightSpeedMs: 5,
		areaM2: 5e3
	});
	const drone = droneById(droneId);
	const results = (0, import_react.useMemo)(() => computeFlight(drone, input), [drone, input]);
	const set = (k, v) => setInput((p) => ({
		...p,
		[k]: isNaN(v) ? 0 : v
	}));
	const copy = () => {
		const text = [
			`Flycam: ${drone.name}`,
			`Độ cao bay: ${input.altitudeM} m`,
			`Overlap: ${input.overlapFront}/${input.overlapSide}%`,
			`Số ảnh dự kiến: ${results.estimatedPhotos}`,
			`Thời gian bay: ~${results.estimatedDurationMin} phút`,
			`Diện tích phủ: ${input.areaM2} m²`,
			`Dung lượng ước tính: ${results.storageGb} GB`
		].join("\n");
		navigator.clipboard?.writeText(text);
		toast.success("Đã sao chép tham số bay");
	};
	const numField = (label, key, unit, step = 1) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
		htmlFor: key,
		children: [
			label,
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-muted-foreground",
				children: [
					"(",
					unit,
					")"
				]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		id: key,
		type: "number",
		step,
		value: input[key],
		onChange: (e) => set(key, parseFloat(e.target.value)),
		className: "mt-1.5 h-11"
	})] });
	const resultCards = [
		{
			icon: ArrowUpFromLine,
			label: "Độ cao bay",
			value: `${results.altitudeM} m`,
			primary: true
		},
		{
			icon: Camera,
			label: "Số ảnh dự kiến",
			value: `~${results.estimatedPhotos} ảnh`
		},
		{
			icon: Clock,
			label: "Thời gian bay",
			value: `~${results.estimatedDurationMin} phút`
		},
		{
			icon: Ruler,
			label: "Vùng phủ 1 ảnh",
			value: `${results.footprintWidthM}×${results.footprintHeightM} m`
		},
		{
			icon: HardDrive,
			label: "Dung lượng ước tính",
			value: `${results.storageGb} GB`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-6 px-4 py-6 sm:py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Công cụ tính tham số bay",
			description: "Nhập độ cao bay và thông số Flycam để ước lượng số ảnh, thời gian và dung lượng.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: copy,
				className: "h-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), " Sao chép"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold",
						children: "Thông số flycam"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Model drone" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: droneId,
								onValueChange: setDroneId,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "mt-1.5 h-11",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: drones.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: d.id,
									children: d.name
								}, d.id)) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-xs text-muted-foreground",
								children: drone.sensorDesc
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-md bg-muted p-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Tiêu cự"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-medium",
										children: [drone.focalLengthMm, " mm"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-md bg-muted p-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Kích thước cảm biến"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-medium",
										children: [drone.sensorWidthMm, " mm"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-md bg-muted p-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Độ phân giải"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-medium",
										children: [
											drone.imageWidthPx,
											"×",
											drone.imageHeightPx,
											" px"
										]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-6 font-display text-base font-semibold",
						children: "Thông số bay"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid grid-cols-2 gap-3",
						children: [
							numField("Độ cao bay", "altitudeM", "m", 1),
							numField("Diện tích phủ", "areaM2", "m²", 100),
							numField("Overlap trước", "overlapFront", "%", 5),
							numField("Overlap cạnh", "overlapSide", "%", 5),
							numField("Tốc độ bay", "flightSpeedMs", "m/s", .5)
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "bg-gradient-to-br from-primary to-accent p-5 text-primary-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-primary-foreground/80",
							children: "Kết quả tính toán"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 grid grid-cols-2 gap-3",
							children: resultCards.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-lg p-3 ${r.primary ? "bg-primary-foreground/20" : "bg-primary-foreground/10"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs text-primary-foreground/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(r.icon, { className: "h-3.5 w-3.5" }),
										" ",
										r.label
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-lg font-semibold",
									children: r.value
								})]
							}, r.label))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-md bg-muted p-2.5 text-xs text-muted-foreground",
							children: "Số ảnh, thời gian và dung lượng là ước lượng tham khảo; kết quả thực tế phụ thuộc địa hình, kiểu bay và phần mềm xử lý."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-semibold mb-3",
							children: "Hướng dẫn quy trình bay theo hiện trường"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "cursor-pointer p-4 hover:border-primary/50 transition-colors",
									onClick: () => toast("Đang phát triển. Vui lòng truy cập lại sau"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: "Hiện trường Chết người"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "cursor-pointer p-4 hover:border-primary/50 transition-colors",
									onClick: () => toast("Đang phát triển. Vui lòng truy cập lại sau"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: "Cháy - Nổ"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "cursor-pointer p-4 hover:border-primary/50 transition-colors",
									onClick: () => toast("Đang phát triển. Vui lòng truy cập lại sau"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: "Tai nạn giao thông"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: "cursor-pointer p-4 hover:border-primary/50 transition-colors",
									onClick: () => toast("Đang phát triển. Vui lòng truy cập lại sau"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: "Trộm cắp tài sản"
									})
								})
							]
						})]
					})
				]
			})]
		})]
	});
}
var equipmentGroups = [
	{
		id: "drone",
		title: "Thiết bị bay (Drone)",
		type: "compare",
		rows: [
			{
				item: "Drone",
				min: "DJI Air 2S",
				optimal: "DJI Matrice 350 RTK + Zenmuse P1"
			},
			{
				item: "Cảm biến camera",
				min: "1\" CMOS, 20 MP",
				optimal: "Full-frame 45 MP (Sony A7R IV)"
			},
			{
				item: "Ống kính",
				min: "24 mm (tương đương)",
				optimal: "24 mm + 35 mm + 50 mm (hoán đổi)"
			},
			{
				item: "Cảm biến tránh vật cản",
				min: "Đa hướng (tối thiểu: trước, dưới)",
				optimal: "Đa hướng + RTK positioning"
			},
			{
				item: "GNSS",
				min: "GPS + GLONASS + Galileo",
				optimal: "RTK/PPK (độ chính xác ≤ 2 cm)"
			},
			{
				item: "Pin dự phòng",
				min: "3 pin (tổng ≥ 60 phút)",
				optimal: "6 pin (≥ 120 phút)"
			},
			{
				item: "Thẻ nhớ",
				min: "64 GB UHS-I U3",
				optimal: "128 GB UHS-II U3 × 2"
			},
			{
				item: "Phụ kiện",
				min: "Cánh quạt dự phòng",
				optimal: "Đèn LED chiếu sáng, dù (parachute)"
			}
		]
	},
	{
		id: "gcp",
		title: "GCP",
		type: "simple",
		rows: [{
			item: "Bạt/miếng Bia tiêu điểm GCP",
			desc: "In chữ thập/bàn cờ, ≥ 30×30 cm (nhỏ) / ≥ 60×60 cm (lớn). Tương phản cao. Số lượng ≥ 5."
		}]
	},
	{
		id: "software",
		title: "Phần mềm",
		type: "simple",
		rows: [
			{
				item: "Phần mềm điều khiển thiết bị bay",
				desc: "DJI Fly"
			},
			{
				item: "Phần mềm dựng hiện trường 3D",
				desc: "RealityCapture"
			},
			{
				item: "Xem mô hình 3D và xử lý mô hình",
				desc: "FARO SCENE"
			},
			{
				item: "Kiểm tra không phận an toàn bay",
				desc: "https://cambay.mod.gov.vn/"
			}
		]
	},
	{
		id: "hardware",
		title: "Phần cứng xử lý. Yêu cầu cấu hình máy tính cao để xử lý hiện trường 3D",
		type: "compare",
		rows: [
			{
				item: "CPU",
				min: "Intel Core i7 / Ryzen 7 (8 nhân)",
				optimal: "Intel Core i9 / Ryzen 9 (16+ nhân)"
			},
			{
				item: "RAM",
				min: "32 GB",
				optimal: "64 GB"
			},
			{
				item: "GPU",
				min: "NVIDIA RTX 3060 (8 GB VRAM)",
				optimal: "NVIDIA RTX 4080/4090 (16-24 GB VRAM)"
			},
			{
				item: "Ổ cứng",
				min: "SSD 512 GB",
				optimal: "NVMe SSD 2 TB + HDD 4 TB"
			},
			{
				item: "Màn hình",
				min: "15\" Full HD IPS",
				optimal: "17\" 4K IPS (kiểm tra texture)"
			}
		]
	}
];
var Table = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
		ref,
		className: cn("w-full caption-bottom text-sm", className),
		...props
	})
}));
Table.displayName = "Table";
var TableHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
	ref,
	className: cn("[&_tr]:border-b", className),
	...props
}));
TableHeader.displayName = "TableHeader";
var TableBody = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
	ref,
	className: cn("[&_tr:last-child]:border-0", className),
	...props
}));
TableBody.displayName = "TableBody";
var TableFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
	ref,
	className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
	...props
}));
TableFooter.displayName = "TableFooter";
var TableRow = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
	ref,
	className: cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
	...props
}));
TableRow.displayName = "TableRow";
var TableHead = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
	ref,
	className: cn("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableHead.displayName = "TableHead";
var TableCell = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
	ref,
	className: cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableCell.displayName = "TableCell";
var TableCaption = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
	ref,
	className: cn("mt-4 text-sm text-muted-foreground", className),
	...props
}));
TableCaption.displayName = "TableCaption";
var Route$4 = createFileRoute("/equipment")({
	head: () => ({ meta: [{ title: "Thiết bị chuẩn — Flycam KTHS" }, {
		name: "description",
		content: "Bảng thiết bị bay, GCP, phần mềm, phần cứng xử lý và bảo hộ chuẩn cho KTHS."
	}] }),
	component: EquipmentPage
});
function EquipmentPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Dụng cụ & trang thiết bị chuẩn",
				description: "Khuyến nghị thiết bị cho quy trình bay Flycam và xử lý hiện trường 3D."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-base font-semibold",
					children: "Profile drone tích hợp"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Model" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Tiêu cự" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Cảm biến" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Độ phân giải" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: drones.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-medium",
							children: d.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [d.focalLengthMm, " mm"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [d.sensorWidthMm, " mm"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
							d.imageWidthPx,
							"×",
							d.imageHeightPx
						] })
					] }, d.id)) })] })
				})]
			}),
			equipmentGroups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-base font-semibold",
					children: g.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 overflow-x-auto",
					children: g.type === "compare" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Hạng mục" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Tối thiểu" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Tối ưu" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: g.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-medium",
							children: r.item
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-muted-foreground",
							children: r.min
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.optimal })
					] }, r.item)) })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Hạng mục" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Mô tả" })] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: g.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-medium align-top",
						children: r.item
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-muted-foreground",
						children: r.desc
					})] }, r.item)) })] })
				})]
			}, g.id))
		]
	});
}
var Route$3 = createFileRoute("/bookmarks")({
	head: () => ({ meta: [{ title: "Đã đánh dấu — Drone Photogrammetry KTHS" }, {
		name: "description",
		content: "Các module bạn đã đánh dấu để tra cứu nhanh."
	}] }),
	component: BookmarksPage
});
function BookmarksPage() {
	const [ids, setIds] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setIds(getBookmarks());
	}, []);
	const mods = ids.map(moduleById).filter(Boolean);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Đã đánh dấu",
			description: "Module bạn lưu để tra cứu nhanh."
		}), mods.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "mx-auto h-8 w-8 text-muted-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted-foreground",
					children: "Chưa có mục nào được đánh dấu."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "Khám phá module"
					})
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: mods.map((m) => {
				if (!m) return null;
				const meta = sceneMeta[m.sceneType];
				const Icon = meta.icon;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/module/$moduleId",
					params: { moduleId: m.id },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "group h-full border-l-4 p-5 transition hover:shadow-md",
						style: { borderLeftColor: meta.colorVar },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${meta.bgSoftClass}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-5 w-5 ${meta.textClass}` })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display font-semibold",
									children: m.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 line-clamp-2 text-sm text-muted-foreground",
									children: m.summary
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary group-hover:gap-2",
							children: ["Xem quy trình ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 transition-all" })]
						})]
					})
				}, m.id);
			})
		})]
	});
}
function progressOf(s) {
	const items = Object.values(s.items);
	const total = items.length || 1;
	const done = items.filter((i) => i.done).length;
	return Math.round(done / total * 100);
}
function RecentSessions() {
	const [sessions, setSessions] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setSessions(getSessions().slice(0, 4));
	}, []);
	if (!sessions.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-lg font-semibold",
			children: "Phiên hoạt động gần đây"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/history",
			className: "text-sm font-medium text-primary hover:underline",
			children: "Xem tất cả"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-3 grid gap-3 sm:grid-cols-2",
		children: sessions.map((s) => {
			const meta = sceneMeta[s.sceneType];
			const Icon = meta?.icon ?? History;
			const pct = progressOf(s);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/history",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center gap-3 p-4 transition hover:shadow-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${meta?.bgSoftClass ?? "bg-muted"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-5 w-5 ${meta?.textClass ?? "text-muted-foreground"}` })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate font-medium",
										children: s.caseRef || "Không mã"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: [pct, "%"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs text-muted-foreground",
									children: s.moduleTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
									value: pct,
									className: "mt-2 h-1.5"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 shrink-0 text-muted-foreground" })
					]
				})
			}, s.sessionId);
		})
	})] });
}
var Route$2 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Tổng quan — Hiện trường 3D" }, {
		name: "description",
		content: "Chọn loại hiện trường để xem quy trình bay drone & dựng mô hình 3D, chạy checklist tương tác hoặc tính tham số bay."
	}] }),
	component: Dashboard
});
function Dashboard() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl space-y-8 px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border bg-gradient-to-br from-primary to-accent p-6 text-primary-foreground sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						className: "bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/20",
						children: "Sổ tay nghiệp vụ KTHS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 max-w-2xl font-display text-2xl font-bold leading-tight sm:text-3xl",
						children: "Hiện trường 3D"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-sm text-primary-foreground/85",
						children: "Hướng dẫn từng bước thực hiện, tạo bảng checklist tương tác và công cụ tính tham số bay — dùng được ngoài hiện trường, lưu dữ liệu ngay trên thiết bị."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/flight-planner",
							className: "inline-flex h-11 items-center gap-2 rounded-md bg-primary-foreground px-4 text-sm font-semibold text-primary transition hover:opacity-90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-4 w-4" }), " Tính tham số bay"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/history",
							className: "inline-flex h-11 items-center gap-2 rounded-md border border-primary-foreground/30 px-4 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4" }), " Lịch sử phiên hoạt động"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-semibold",
					children: "Bắt đầu"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Xem quy trình xử lý hiện trường hoặc tính tham số bay."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/module/$moduleId",
							params: { moduleId: "module_general" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "group h-full border-l-4 p-5 transition hover:shadow-md",
								style: { borderLeftColor: "var(--scene-general)" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-scene-general/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drone, { className: "h-6 w-6 text-scene-general" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-base font-semibold leading-snug",
											children: "Quy trình xử lý hiện trường"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 line-clamp-3 text-sm text-muted-foreground",
											children: "Quy trình 12 bước chuẩn từ đánh giá hiện trường, lập kế hoạch bay, đặt GCP, bay chụp đến xử lý ảnh và xuất mô hình 3D."
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-center justify-between text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { className: "h-3.5 w-3.5" }), "3 mục"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 font-medium text-primary group-hover:gap-2",
										children: ["Xem quy trình ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 transition-all" })]
									})]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/flight-planner",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "flex h-full flex-col justify-between border-dashed p-5 transition hover:shadow-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-6 w-6 text-accent" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-semibold",
										children: "Công cụ tính tham số bay"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: "Tính độ cao bay, số ảnh, thời gian từ GSD mục tiêu và loại drone."
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary",
									children: ["Mở công cụ ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
								})]
							})
						}),
						[
							{
								title: "Hiện trường Chết người",
								icon: Skull,
								desc: "Quy trình xử lý hiện trường có người chết bằng Flycam."
							},
							{
								title: "Cháy - Nổ",
								icon: Flame,
								desc: "Quy trình xử lý hiện trường cháy nổ bằng Flycam."
							},
							{
								title: "Tai nạn giao thông",
								icon: Car,
								desc: "Quy trình xử lý hiện trường tai nạn giao thông bằng Flycam."
							},
							{
								title: "Trộm cắp tài sản",
								icon: Shield,
								desc: "Quy trình xử lý hiện trường trộm cắp tài sản bằng Flycam."
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "cursor-pointer border-l-4 p-5 transition hover:shadow-md",
							style: { borderLeftColor: "var(--muted-foreground)" },
							onClick: () => toast("Đang phát triển. Vui lòng truy cập lại sau"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-muted/50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-6 w-6 text-muted-foreground" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-semibold leading-snug",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 line-clamp-3 text-sm text-muted-foreground",
										children: item.desc
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { className: "h-3.5 w-3.5" }), "Đang phát triển"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: ["Xem thêm ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
								})]
							})]
						}, item.title))
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecentSessions, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-safety/40 bg-safety/10 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm font-semibold text-safety-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 text-safety" }), " Lưu ý"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Đây là công cụ tham khảo & hỗ trợ lập kế hoạch dành cho cán bộ Kỹ thuật hình sự. Trong nội dung trình bày có sử dụng một số thuật ngữ rút gọn, các đồng chí vào tra cứu và nhập thuật ngữ sẽ hiển thị nội dung giải thích. Mọi thắc mắc về chuyên môn và hướng dẫn bay, vui lòng liên hệ đồng chí Thượng tá Nguyễn Đức Nghĩa - Đội trưởng."
				})]
			})
		]
	});
}
function SafetyBanner({ warnings }) {
	if (!warnings.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-safety/40 bg-safety/15 p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 font-display text-sm font-bold text-safety-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-safety" }), "CẢNH BÁO AN TOÀN"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 space-y-1.5 text-sm text-foreground/90",
			children: warnings.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-safety" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: w })]
			}, i))
		})]
	});
}
function BookmarkButton({ id }) {
	const [marked, setMarked] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setMarked(isBookmarked(id));
	}, [id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "outline",
		size: "icon",
		className: "h-10 w-10 shrink-0",
		"aria-label": marked ? "Bỏ đánh dấu" : "Đánh dấu",
		onClick: () => setMarked(toggleBookmark(id)),
		children: marked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-5 w-5 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-5 w-5" })
	});
}
var Route$1 = createFileRoute("/module/$moduleId")({
	loader: ({ params }) => {
		const mod = moduleById(params.moduleId);
		if (!mod) throw notFound();
		return { mod };
	},
	head: ({ loaderData }) => ({ meta: loaderData ? [
		{ title: `${loaderData.mod.title} — Drone 3D KTHS` },
		{
			name: "description",
			content: loaderData.mod.summary
		},
		{
			property: "og:title",
			content: loaderData.mod.title
		},
		{
			property: "og:description",
			content: loaderData.mod.summary
		}
	] : [] }),
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-12 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-xl font-semibold",
			children: "Không tìm thấy module"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className: "mt-4 inline-block text-primary hover:underline",
			children: "← Về trang chủ"
		})]
	}),
	component: ModulePage
});
function ModulePage() {
	const { mod } = Route$1.useLoaderData();
	const meta = sceneMeta[mod.sceneType];
	const Icon = meta.icon;
	const recBadges = [
		{
			icon: ArrowUpFromLine,
			label: "Độ cao",
			value: mod.recommendation.altitude
		},
		{
			icon: Grid3x3,
			label: "Pattern",
			value: mod.recommendation.pattern
		},
		{
			icon: Camera,
			label: "Ảnh xiên",
			value: mod.recommendation.oblique
		}
	].filter((b) => b.value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${meta.bgSoftClass}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-7 w-7 ${meta.textClass}` })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold tracking-tight",
							children: mod.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkButton, { id: mod.id })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: mod.summary
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafetyBanner, { warnings: mod.safetyWarnings }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: recBadges.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 text-xs font-medium text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.icon, { className: "h-3.5 w-3.5" }),
							" ",
							b.label,
							" khuyến nghị"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm font-semibold",
						children: b.value
					})]
				}, b.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "lg",
					className: "h-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/checklist/$sceneType",
						params: { sceneType: mod.sceneType },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "h-5 w-5" }), " Chạy checklist module này"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					size: "lg",
					className: "h-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/flight-planner",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-5 w-5" }), " Mở công cụ tính tham số bay"]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-5",
				children: mod.sections.map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-lg font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-primary",
								children: [sec.order, "."]
							}),
							" ",
							sec.title
						]
					}),
					sec.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: sec.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 space-y-3",
						children: sec.steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-semibold",
									children: step.title
								}),
								step.purpose && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-foreground",
										children: "Mục đích: "
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: step.purpose
									})]
								}),
								step.actions && step.actions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
										children: "Thao tác"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-1.5 space-y-1 text-sm",
										children: step.actions.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: a })]
										}, i))
									})]
								}),
								step.formulas && step.formulas.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 rounded-md bg-muted p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sigma, { className: "h-3.5 w-3.5" }), " Công thức"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-1.5 space-y-1",
										children: step.formulas.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "font-mono text-xs",
											children: f
										}, i))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid gap-3 sm:grid-cols-2",
									children: [step.tools && step.tools.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-3.5 w-3.5" }), " Dụng cụ"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-1.5 space-y-1 text-sm text-muted-foreground",
										children: step.tools.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", t] }, i))
									})] }), step.commonMistakes && step.commonMistakes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-destructive",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), " Sai lầm thường gặp"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-1.5 space-y-1 text-sm text-muted-foreground",
										children: step.commonMistakes.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", c] }, i))
									})] })]
								}),
								step.processingTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 flex items-center gap-1.5 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
										" Thời gian xử lý: ",
										step.processingTime
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 border-t pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquareCheckBig, { className: "h-3.5 w-3.5" }),
											" Checklist (",
											step.checklist.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-1.5 space-y-1 text-sm",
										children: step.checklist.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 text-muted-foreground",
												children: "☐"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [c.label, c.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "outline",
												className: "ml-1.5 border-destructive/40 text-[10px] text-destructive",
												children: "bắt buộc"
											})] })]
										}, c.id))
									})]
								})
							]
						}, step.id))
					})
				] }, sec.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-3 border-t pt-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "lg",
					className: "h-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/checklist/$sceneType",
						params: { sceneType: mod.sceneType },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "h-5 w-5" }), " Bắt đầu checklist tương tác"]
					})
				})
			})
		]
	});
}
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
var Route = createFileRoute("/checklist/$sceneType")({
	loader: ({ params }) => {
		const mod = moduleBySceneType(params.sceneType);
		if (!mod) throw notFound();
		return { mod };
	},
	head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `Checklist: ${loaderData.mod.title} — Drone 3D KTHS` }] : [] }),
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-12 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-xl font-semibold",
			children: "Không tìm thấy checklist"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className: "mt-4 inline-block text-primary hover:underline",
			children: "← Về trang chủ"
		})]
	}),
	component: ChecklistPage
});
function ChecklistPage() {
	const { mod } = Route.useLoaderData();
	const navigate = useNavigate();
	const meta = sceneMeta[mod.sceneType];
	const flatSteps = (0, import_react.useMemo)(() => mod.sections.flatMap((sec) => sec.steps.map((step) => ({
		...step,
		sectionTitle: sec.title
	}))), [mod]);
	const allItems = (0, import_react.useMemo)(() => flatSteps.flatMap((s) => s.checklist), [flatSteps]);
	const requiredIds = (0, import_react.useMemo)(() => allItems.filter((i) => i.required).map((i) => i.id), [allItems]);
	const [started, setStarted] = (0, import_react.useState)(false);
	const [sessionId] = (0, import_react.useState)(() => uid());
	const [caseRef, setCaseRef] = (0, import_react.useState)("");
	const [location, setLocation] = (0, import_react.useState)("");
	const [stepIdx, setStepIdx] = (0, import_react.useState)(0);
	const [items, setItems] = (0, import_react.useState)({});
	const [notes, setNotes] = (0, import_react.useState)("");
	const doneCount = Object.values(items).filter((i) => i.done).length;
	const totalCount = allItems.length;
	const pct = totalCount ? Math.round(doneCount / totalCount * 100) : 0;
	const missingRequired = requiredIds.filter((id) => !items[id]?.done);
	const buildSession = (status) => ({
		sessionId,
		sceneType: mod.sceneType,
		moduleId: mod.id,
		moduleTitle: mod.title,
		caseRef,
		location,
		startedAt: (/* @__PURE__ */ new Date()).toISOString(),
		updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
		status,
		items,
		notes
	});
	(0, import_react.useEffect)(() => {
		if (!started) return;
		saveSession(buildSession(missingRequired.length === 0 ? "completed" : "in_progress"));
	}, [
		items,
		notes,
		started
	]);
	const toggleItem = (id) => {
		setItems((prev) => {
			const cur = prev[id];
			return {
				...prev,
				[id]: cur?.done ? {
					...cur,
					done: false
				} : {
					...cur,
					done: true,
					doneAt: (/* @__PURE__ */ new Date()).toISOString()
				}
			};
		});
	};
	const setItemNote = (id, note) => {
		setItems((prev) => ({
			...prev,
			[id]: {
				...prev[id],
				done: prev[id]?.done ?? false,
				note
			}
		}));
	};
	if (!started) {
		const Icon = meta.icon;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-md px-4 py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/module/$moduleId",
				params: { moduleId: mod.id },
				className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Quay lại module"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-4 p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `flex h-12 w-12 items-center justify-center rounded-xl ${meta.bgSoftClass}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-7 w-7 ${meta.textClass}` })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-xl font-bold",
						children: "Chạy checklist"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: mod.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "caseRef",
							children: "Mã nội bộ / số vụ việc"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "caseRef",
							value: caseRef,
							onChange: (e) => setCaseRef(e.target.value),
							placeholder: "VD: TL-2026-0001",
							className: "mt-1.5 h-11"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "loc",
							children: "Địa điểm (tùy chọn)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "loc",
							value: location,
							onChange: (e) => setLocation(e.target.value),
							placeholder: "Mô tả ngắn địa điểm",
							className: "mt-1.5 h-11"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 rounded-md bg-muted p-3 text-xs text-muted-foreground",
						children: "Dữ liệu chỉ lưu trên thiết bị này. Bật chế độ riêng tư bằng cách không nhập tọa độ GPS thực."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "mt-5 h-12 w-full",
						size: "lg",
						onClick: () => setStarted(true),
						children: [
							"Bắt đầu — ",
							totalCount,
							" mục"
						]
					})
				]
			})]
		});
	}
	const step = flatSteps[stepIdx];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-4 py-4 sm:py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/module/$moduleId",
					params: { moduleId: mod.id },
					className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }),
						" ",
						mod.title
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
					variant: "outline",
					children: [
						"Bước ",
						stepIdx + 1,
						"/",
						flatSteps.length
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: "Tiến độ tổng"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted-foreground",
						children: [
							doneCount,
							"/",
							totalCount,
							" · ",
							pct,
							"%"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
					value: pct,
					className: "mt-1.5 h-2.5"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 lg:grid-cols-[1fr_300px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-4 sm:p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-primary",
							children: step.sectionTitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-0.5 font-display text-lg font-semibold",
							children: step.title
						}),
						step.purpose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: step.purpose
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-3",
							children: step.checklist.map((c) => {
								const state = items[c.id];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-lg border p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex cursor-pointer items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
												checked: !!state?.done,
												onCheckedChange: () => toggleItem(c.id),
												className: "mt-0.5 h-5 w-5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex-1 text-sm",
												children: [c.label, c.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: "outline",
													className: "ml-1.5 border-destructive/40 text-[10px] text-destructive",
													children: "bắt buộc"
												})]
											})]
										}),
										c.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 pl-8 text-xs text-muted-foreground",
											children: c.note
										}),
										c.safetyAlert && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1.5 ml-8 flex items-center gap-1.5 rounded bg-safety/15 px-2 py-1 text-xs text-safety-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5 text-safety" }),
												" ",
												c.safetyAlert
											]
										}),
										state?.done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: state.note ?? "",
											onChange: (e) => setItemNote(c.id, e.target.value),
											placeholder: "Ghi chú…",
											className: "mt-2 ml-8 h-9 w-[calc(100%-2rem)] text-sm"
										})
									]
								}, c.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex items-center justify-between gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "h-11",
									disabled: stepIdx === 0,
									onClick: () => setStepIdx((i) => Math.max(0, i - 1)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" }), " Quay"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									className: "h-11",
									onClick: () => {
										saveSession(buildSession(missingRequired.length === 0 ? "completed" : "in_progress"));
										toast.success("Đã lưu phiên");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), " Lưu"]
								}),
								stepIdx < flatSteps.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "h-11",
									onClick: () => setStepIdx((i) => i + 1),
									children: ["Tiếp ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "h-11",
									onClick: () => {
										if (missingRequired.length > 0) {
											toast.warning(`Còn ${missingRequired.length} mục bắt buộc chưa hoàn thành`);
											return;
										}
										saveSession(buildSession("completed"));
										toast.success("Hoàn thành checklist!");
										navigate({ to: "/history" });
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), " Hoàn thành"]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
									children: "Tham số bay khuyến nghị"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "mt-2 space-y-1.5 text-sm",
									children: [mod.recommendation.altitude && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted-foreground",
											children: "Độ cao"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-right font-medium",
											children: mod.recommendation.altitude
										})]
									}), mod.recommendation.pattern && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted-foreground",
											children: "Pattern"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-right font-medium",
											children: mod.recommendation.pattern
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "sm",
									className: "mt-3 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/flight-planner",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-4 w-4" }), " Tính tham số bay"]
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "snotes",
								className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
								children: "Ghi chú phiên"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "snotes",
								value: notes,
								onChange: (e) => setNotes(e.target.value),
								placeholder: "Ghi chú chung cho phiên này…",
								className: "mt-2 min-h-24"
							})]
						}),
						missingRequired.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							className: "border-destructive/30 bg-destructive/5 p-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1.5 text-sm font-medium text-destructive",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4" }),
									" Còn ",
									missingRequired.length,
									" mục bắt buộc"
								]
							})
						})
					]
				})]
			})
		]
	});
}
var SettingsRoute = Route$10.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => Route$11
});
var SearchRoute = Route$9.update({
	id: "/search",
	path: "/search",
	getParentRoute: () => Route$11
});
var LegalRoute = Route$8.update({
	id: "/legal",
	path: "/legal",
	getParentRoute: () => Route$11
});
var HistoryRoute = Route$7.update({
	id: "/history",
	path: "/history",
	getParentRoute: () => Route$11
});
var GlossaryRoute = Route$6.update({
	id: "/glossary",
	path: "/glossary",
	getParentRoute: () => Route$11
});
var FlightPlannerRoute = Route$5.update({
	id: "/flight-planner",
	path: "/flight-planner",
	getParentRoute: () => Route$11
});
var EquipmentRoute = Route$4.update({
	id: "/equipment",
	path: "/equipment",
	getParentRoute: () => Route$11
});
var BookmarksRoute = Route$3.update({
	id: "/bookmarks",
	path: "/bookmarks",
	getParentRoute: () => Route$11
});
var IndexRoute = Route$2.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$11
});
var ModuleModuleIdRoute = Route$1.update({
	id: "/module/$moduleId",
	path: "/module/$moduleId",
	getParentRoute: () => Route$11
});
var rootRouteChildren = {
	IndexRoute,
	BookmarksRoute,
	EquipmentRoute,
	FlightPlannerRoute,
	GlossaryRoute,
	HistoryRoute,
	LegalRoute,
	SearchRoute,
	SettingsRoute,
	ChecklistSceneTypeRoute: Route.update({
		id: "/checklist/$sceneType",
		path: "/checklist/$sceneType",
		getParentRoute: () => Route$11
	}),
	ModuleModuleIdRoute
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
