import axios from "axios";
import type { DoctorDto, GetDoctor, PostDoctorDto } from "../Types/Doctor";
import { http } from "./http";


// const url = `${import.meta.env.VITE_BASE_URL}/Doctors`;

export async function GetDoctors():Promise<GetDoctor[]>{
    //const {data} =  await axios.get<GetDoctor[]>(url);
    const {data} = await http.get<GetDoctor[]>("/Doctors");
    return data;
}

export async function GetDoctorById(doctorId: string):Promise<DoctorDto>{
    //const {data} =  await axios.get<GetDoctor[]>(url);
    const {data} = await http.get<GetDoctor>(`/Doctors/${doctorId}`);
    return data;
}



export async function PostDoctors(doctor:PostDoctorDto):Promise<GetDoctor>{
    //const {data} =  await axios.post<GetDoctor>(url,doctor);
    // const {data} = await http.post<GetDoctor>(url,doctor);
    const {data} = await http.post<GetDoctor>("/Doctors",doctor);
    return data;
}

export async function UpdateDoctor(id: string, doctor: PostDoctorDto): Promise<GetDoctor> {
    // const {data} = await axios.put<GetDoctor>(`${url}/${id}`, doctor);
    const {data} = await http.put<GetDoctor>(`/Doctors/${id}`, doctor);
    return data;
}

export async function DeleteDoctor(id: string): Promise<void> {
    // await axios.delete(`${url}/${id}`);
    await http.delete(`/Doctors/${id}`);
}