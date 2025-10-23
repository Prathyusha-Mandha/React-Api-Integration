import { http } from "./http";

type Role={
    roleName:string;
}

type LoginRequest = {username:string;password:string};
type LoginResponse = {token:string; role?:Role};

export async function getToken(req:LoginRequest):Promise<LoginResponse>{
    const {data} = await http.post<LoginResponse>("/Token/login",req);
    return data;
}
