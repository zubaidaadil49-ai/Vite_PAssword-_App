import React, { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordref = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    useEffect(() => {
        let passwords = localStorage.getItem("password")
        if (passwords) {
            setpasswordArray(JSON.parse(passwords))
        }
    }, [])

    const showPassword = () => {
        passwordref.current.type = 'text'
        console.log(ref.current.src)
        if (ref.current.src.includes('icons/closeeye1.png')) {
            passwordref.current.type = 'password'
            ref.current.src = 'icons/eye.png'
        }
        else {
            ref.current.src = 'icons/closeeye2.png'
            passwordref.current.type = 'text'
        }
    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }// Save password
    const savepassword = () => {
        setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
        localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
        console.log([...passwordArray, form])
        setform({ site: "", username: "", password: "" })
          toast.success('Your Password is saved !', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: "Bounce"
        });
    }//delete password
    const deletPassword = (id) => {
        console.log("id is deleted", id)
        let c = confirm("Do you really want to delete it ?")
        if (c) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))

        }
    }
    const editPassword = (id) => {
        console.log("Edit password", id)
        setform(passwordArray.filter(item => item.id === id)[0])
        setpasswordArray(passwordArray.filter(item => item.id !== id))

    }//clipboard
    const copyText = (text) => {
        toast.success('🦄 Copy To Clipboard', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: "Bounce"
        });
        navigator.clipboard.writeText(text)
    }

    return (
        <>
            <ToastContainer
                position="top-left"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition="Bounce"
            />
           <div className="mycontainer px-4 md:px-8">
  {/* Header */}
  <h1 className="text-4xl font-bold text-center">
    <span className="text-green-400">&lt;</span>
    <span>Pass</span>
    <span className="text-green-400">OP/&gt;</span>
  </h1>
  <p className="text-green-900 text-lg text-center">Your Own Password Manager</p>

  {/* Form Section */}
  <div className="flex flex-col p-4 text-black gap-6">
    <input 
      value={form.site} 
      onChange={handleChange} 
      className="rounded-full border border-green-500 w-full px-4 py-2" 
      placeholder="Enter your website URL" 
      type="text" 
      name="site" 
    />

    {/* Username & Password - Stack on small, side-by-side on md+ */}
    <div className="flex flex-col md:flex-row w-full gap-6">
      <input 
        value={form.username} 
        onChange={handleChange} 
        className="rounded-full border border-green-500 w-full px-4 py-2" 
        placeholder="Enter your username" 
        type="text" 
        name="username" 
      />
      <div className="relative w-full">
        <input 
          ref={passwordref} 
          value={form.password} 
          onChange={handleChange} 
          className="rounded-full border border-green-500 w-full px-4 py-2" 
          placeholder="Password" 
          type="password" 
          name="password" 
        />
        <span className="absolute right-2 top-1 cursor-pointer">
          <img 
            ref={ref} 
            className="p-1" 
            width={40} 
            src="icons/eye.png" 
            onClick={showPassword} 
          />
        </span>
      </div>
    </div>

    {/* Add Password Button */}
    <button 
      className="flex justify-center items-center gap-3 border border-black bg-green-400 hover:bg-green-300 rounded-full px-6 py-2 w-full md:w-fit mx-auto" 
      onClick={savepassword}
    >
      <lord-icon
        src="https://cdn.lordicon.com/efxgwrkc.json"
        trigger="hover"
        colors="primary:#109121"
      />
      Add Password
    </button>
  </div>

  {/* Password List */}
  <div className="passwords mt-6">
    <h2 className="font-bold text-2xl py-4">Your Passwords</h2>

    {passwordArray.length === 0 && (
      <div>No passwords to show</div>
    )}

    {passwordArray.length !== 0 && (
      <div className="overflow-x-auto">
        <table className="table-auto w-full min-w-[600px] border-collapse">
          <thead className="bg-green-900 text-amber-50">
            <tr>
              <th className="py-2 px-4">Site</th>
              <th className="py-2 px-4">Username</th>
              <th className="py-2 px-4">Password</th>
              <th className="py-2 px-4">Delete</th>
              <th className="py-2 px-4">Edit</th>
            </tr>
          </thead>
          <tbody className="bg-green-100">
            {passwordArray.map((item, index) => (
              <tr key={index} className="border-b border-amber-50">
                {/* Site */}
                <td className="py-2 px-4 text-center truncate max-w-[150px]">
                  <div className="flex justify-center items-center gap-2">
                    <span>{item.site}</span>
                    <div 
                      className="size-7 cursor-pointer" 
                      onClick={() => copyText(item.site)}
                    >
                      <lord-icon
                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                        trigger="hover"
                        colors="primary:#0a5c15"
                      />
                    </div>
                  </div>
                </td>

                {/* Username */}
                <td className="py-2 px-4 text-center truncate max-w-[150px]">
                  <div className="flex justify-center items-center gap-2">
                    <span>{item.username}</span>
                    <div 
                      className="size-7 cursor-pointer" 
                      onClick={() => copyText(item.username)}
                    >
                      <lord-icon
                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                        trigger="hover"
                        colors="primary:#0a5c15"
                      />
                    </div>
                  </div>
                </td>

                {/* Password */}
                <td className="py-2 px-4 text-center truncate max-w-[150px]">
                  <div className="flex justify-center items-center gap-2">
                    <span>{item.password}</span>
                    <div 
                      className="size-7 cursor-pointer" 
                      onClick={() => copyText(item.password)}
                    >
                      <lord-icon
                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                        trigger="hover"
                        colors="primary:#0a5c15"
                      />
                    </div>
                  </div>
                </td>

                {/* Delete */}
                <td className="py-2 px-4 text-center">
                  <div 
                    className="flex justify-center items-center gap-1 cursor-pointer" 
                    onClick={() => deletPassword(item.id)}
                  >
                    <span className="hidden sm:inline">Delete</span>
                    <lord-icon
                      src="https://cdn.lordicon.com/xyfswyxf.json"
                      trigger="hover"
                      colors="primary:#109121"
                    />
                  </div>
                </td>

                {/* Edit */}
                <td className="py-2 px-4 text-center">
                  <div 
                    className="flex justify-center items-center gap-1 cursor-pointer" 
                    onClick={() => editPassword(item.id)}
                  >
                    <span className="hidden sm:inline">Edit</span>
                    <lord-icon
                      src="https://cdn.lordicon.com/iwlihxdl.json"
                      trigger="hover"
                      colors="primary:#109121"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
</div>

        </>
    )
}

export default Manager
