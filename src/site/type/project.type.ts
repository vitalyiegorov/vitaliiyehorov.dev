export interface Project {
    readonly name: string;
    readonly about: string;
    readonly links: Readonly<Record<string, string>>;
}
