export type tProjectMediaKind = "Screenshot" | "Diagram";

export interface IProjectMedia
{
    url: string;
    caption: string | null;
    kind: tProjectMediaKind;
}

export interface IProject
{
    id: number;
    title: string;
    description: string;
    repoUrl: string | null;
    liveUrl: string | null;
    imageUrl: string | null;
    skills: string[];
    media: IProjectMedia[];
}
