"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPageComponent() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [nama, setNama] = useState<string>("");
  const [noTelpon, setNoTelpon] = useState<string>("");

  const route = useRouter()
  const BackendData = "http://localhost:8000"

  //setelah data di simpan ke dalam state maka data harus di kirim ke API Backend
  const SubmitForm = async (e: React.FormEvent) => {
    //Action Pengiriman Data

    e.preventDefault();
    //
    const data = new FormData();
    data.append("Email", email);
    data.append("Password", password);
    data.append("Nama", nama);
    data.append("NoTelpon", noTelpon);

    try{
        //Aksi Pengiriman Data Di MULAI 
        const Response = await axios.post(`${BackendData}/auth/register`, data)

        console.log("Response API Backned")
        //setelah dia berhasil kirim data KE API Backend kita akan Pindahkan dia Kehalaman /login
        route.push("/auth/login")
    }catch(error){
        console.log("error", error)   
    }

  };

  return (
    <>
      <div className="bg-gradient-to-br from-amber-400 to-orange-500 flex justify-center items-center min-h-screen px-4">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">
          <h2 className="text-gray-800 text-center font-extrabold text-3xl mb-6">
            Register
          </h2>

          <form onSubmit={SubmitForm}  className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Masukan Email"
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                className="w-full px-4 py-2 text-gray-800 rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Masukan Password"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                className="w-full px-4 py-2 text-gray-800 rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Nama
              </label>
              <input
                type="text"
                placeholder="Masukan Nama"
                onChange={(e) => {
                  setNama(e.target.value);
                }}
                className="w-full px-4 py-2 text-gray-800 rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                No Telpon
              </label>
              <input
                type="number"
                placeholder="Masukan Nomor Telpon"
                onChange={(e) => {
                  setNoTelpon(e.target.value);
                }}
                className="w-full px-4 py-2 text-gray-800 rounded-xl border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl w-full shadow-md transition duration-200"
              type="submit"
            >
              Daftar
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
