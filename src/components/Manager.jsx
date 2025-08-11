import React, { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const imageRef = useRef(null)
    const inputRef = useRef(null)
    const [form, setForm] = useState({ site: "", user: "", pass: "" })
    const [passwordArray, setpasswordArray] = useState([])
    const getPass = async () => {
        let pass = await fetch("http://localhost:3000/")
        let pa = await pass.json()

        setpasswordArray(pa)
        console.log(pa)



    }
    useEffect(() => {
        getPass()

    }, [])


    const showPassword = () => {
        const input = inputRef.current
        const image = imageRef.current
        console.log(image)

        if (!input || !image) return

        if (input.type == "password") {
            input.type = "text"
            image.src = "/hidden.png"
        }
        else {
            input.type = "password"
            image.src = "/eye.png"
        }

    }
    const copyText = (text) => {
        toast('Copied To Clipboard', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
        navigator.clipboard.writeText(text)
    }
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })

    }
    const savePass = async () => {
        if (form.pass.length > 3 && form.user.length > 3 && form.site.length > 3) {
             await fetch("http://localhost:3000/", {
            method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({id:form.id})
        })

            toast('Password Saved Successfully', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            const forme = { ...form, id: uuidv4() }
            setpasswordArray([...passwordArray, forme])
            let res = await fetch("http://localhost:3000/", {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() })
            })
            console.log(passwordArray)
        }
        else {
            toast('The Minimum Length of Characters Should be 3', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });

        }
    }

    const deleteItem = async (id) => {
        let c = confirm("Do You Want To delete Permanently")
        if (c) {

            let res = await fetch("http://localhost:3000/", {
                method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id })
            })
            const updatedArray = passwordArray.filter(item => item.id !== id);
            setpasswordArray(updatedArray)
            toast('Deleted Item Successfully', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        }
    }
    const editItem = async (id) => {

        setForm({...passwordArray.filter(item => item.id == id)[0],id:id})
        setpasswordArray(passwordArray.filter(item => item.id != id))
       
    }
        return <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div></div>


            <div className='md:container px-2 md:p-0 mx-auto max-w-5xl min-h-[82vh] '>
                <div className="flex flex-col  h-[30vh] gap-4 p-2 rounded-3xl">
                    <div className="justify-items-center">
                        <h2 className="font-serif font-bold underline decoration-sky-500 text-2xl">&lt;Pass<span className="text-purple-500">OP /&gt;</span></h2>
                        <p className='font-serif font-semibold text-xs text-pink-400 '>This is used to manage your passwords</p>
                    </div>
                    <input type='text' name='site' onChange={handleChange} value={form.site} placeholder=' Enter Your URL' className="bg-violet-200 rounded-full max-w-full  border-1" />
                    <div className="flex flex-row gap-3 justify-between w-full">
                        <input type='text' onChange={handleChange} name='user' placeholder=" Enter Your UserName " value={form.user} className=" bg-violet-200 rounded-full w-full  border-1" />
                        <div className="relative">
                            <input type='password' name='pass' onChange={handleChange} ref={inputRef} value={form.pass} placeholder=" Password" className="bg-violet-200 rounded-full w-full  border-1" /><span className="absolute right-0 top-1 cursor-pointer" onClick={showPassword}>
                                <img src='/eye.png' ref={imageRef} width={25} className="px-1" />
                            </span>
                        </div>
                    </div>
                    <div className="flex justify-center">

                        <button className="bg-sky-400 hover:bg-cyan-300 rounded-full w-45 h-10 flex  px-2 py-1 gap-2 border-1 " onClick={savePass}><lord-icon src="https://cdn.lordicon.com/sbnjyzil.json" trigger="hover" stroke="light" colors="primary:#110a5c,secondary:#242424"></lord-icon>
                            <span className="text-base py-0.5">ADD Password</span></button>
                    </div>
                </div>
                <div className="passwords">
                    <h2 className="text-2xl my-5 text-rose-300 font-bold"> Your Saved Passwords</h2>
                    {passwordArray.length === 0 && <div> No Passwords Saved Yet</div>}
                    {passwordArray.length !== 0 && <table className="table-auto w-full overflow-hidden rounded-md">
                        <thead className="bg-purple-300">
                            <tr >
                                <th className="py-2">Site</th>
                                <th className="py-2">UserName</th>
                                <th className="py-2">Passwords</th>
                                <th className="py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-fuchsia-200">

                            {passwordArray.map(item => {
                                return <tr>
                                    <td className=" py-2 border border-amber-100 text-center w-20 ">
                                        <div className="flex gap-3 justify-center">{item.site}  <button onClick={() => copyText(item.site)} className="bg-sky-400 px-3 cursor-pointer rounded-3xl">copy</button></div></td>
                                    <td className=" py-2 border border-amber-100 text-center w-20">
                                        <div className="flex gap-3 justify-center">{item.user}  <button onClick={() => copyText(item.user)} className="bg-sky-400 px-3 cursor-pointer rounded-3xl">copy</button></div></td>
                                    <td className=" py-2 border border-amber-100 text-center w-20">
                                        <div className="flex gap-3 justify-center">{"*".repeat(item.pass.length)}  <button onClick={() => copyText(item.pass)} className="bg-sky-400 px-3 cursor-pointer rounded-3xl">copy</button></div></td>
                                    <td className=" py-2 border border-amber-100 text-center w-20"><lord-icon onClick={() => editItem(item.id)} className="cursor-pointer"
                                        src="https://cdn.lordicon.com/exymduqj.json"
                                        trigger="hover"
                                        style={{ "width": "25px", "height": "25px" }}>
                                    </lord-icon><lord-icon onClick={() => deleteItem(item.id)} className="cursor-pointer px-4"
                                        src="https://cdn.lordicon.com/jzinekkv.json"
                                        trigger="hover"
                                        style={{ "width": "25px", "height": "25px" }}>
                                        </lord-icon></td>
                                </tr>
                            })
                            }
                        </tbody>
                    </table >}
                </div >
            </div >



        </>
    }

    export default Manager
