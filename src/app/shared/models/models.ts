export interface user {
    id: number,
    userName: string,
    email: string,
    companyName: string
}

export interface post {
    userId: number,
    postId: number,
    title: string,
    body: string
}