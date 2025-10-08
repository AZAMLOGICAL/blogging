import { Link } from "react-router-dom";
import { LabelledInput } from "./LabelledInput";
import type { SignupType } from "@ermazam/blogging-common";
import { useState } from "react";


export const SignupComponent = () =>{
    // initialise the state variables
    const [postInputs, setPostInputs] = useState<SignupType>({
        email : "",
        password : "",
        name : ""
    });

    async function sendRequest(){
        
    }
    return (
        <div className="flex flex-col justify-center">
            <div className="flex-col justify-center">
                <div className="text-3xl font-extrabold">
                Create an account
                </div>
                <div>
                    Already have an account ?
                    <Link className="underline" to="/signin">
                        Sign in
                    </Link>
                </div>
            </div>
            <div>
                    <LabelledInput label="Email" placeholder="Enter your email" onChange={(e) => 
                        {
                            setPostInputs({
                                ...postInputs,
                                email : e.target.value
                            })

                        }} type="email"/>
                    <LabelledInput label="Password" placeholder="Enter your password" onChange={(e) => 
                        {
                            setPostInputs({
                                ...postInputs,
                                password : e.target.value
                            })
                        }
                    } type="password"/>
                    <LabelledInput label="Name" placeholder="Enter your name" onChange={(e) =>
                        {
                            setPostInputs({
                                ...postInputs,
                                name : e.target.value
                            })
                        } 
                    }
                    />
                    <button onClick={sendRequest} type="button" className="mt-8 w-full text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:border-gray-700">Signup</button>

            </div>
        </div>
    )
}