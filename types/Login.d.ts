export interface ILoginUser {
  success: boolean,
  data: {
    _id: string,
    username: string,
    password: string,
    authToken: string,
  }
}