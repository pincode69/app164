export type NoteType = {
    id?: number | undefined;
    title: string;
    text: string;
}

export type ListType = {
    id?: number;
    title: string;
    text: string[];
}

export type GoalType = {
    id?: number;
    title: string;
    startDate: Date;
    endDate: Date;
    text: string;
}

export type Article = {
    id: number;
    title: string;
    img: number;
    shortdesc: string;
    descID: number;
    date: string;
}

export type DescArticle = {
    id: number;
    content: {subtitle: string; text: string}[]
}
