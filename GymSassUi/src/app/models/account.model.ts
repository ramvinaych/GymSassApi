export interface AccountModel{
  status: number,
  message: string,
  success: boolean
}

export interface Login extends AccountModel{
    data: any;
}