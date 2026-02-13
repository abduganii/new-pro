export interface RouteMeta {
    requiresAuth?: boolean;
    roles?: string[];
}

export interface AppRoute {
    url: string;
    Element: React.ComponentType;
    children?: AppRoute[];
    meta?: RouteMeta;
}
