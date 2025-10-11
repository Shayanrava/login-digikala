import { useState } from "react";

function Login() {
    const [isDark , setIsDak] =useState(false)
    return (
        <div className={isDark && "dark"}>
            <div className=" w-full h-screen flex items-center justify-center bg-white  dark:bg-[#353535] flex-col font-iran-sans">
                <div className="flex flex-col w-[90%]  py-14 border-gray-200 border rounded-lg bg-white   dark:bg-[#242424]  sm:w-[60%] md:w-[60%] lg:w-[40%] xl:w-[30%]">
                    <div >
                        <a href=" " className="flex justify-center  "> <img alt="" src="/digikala-logo.png" className="w-[60%]" /></a>
                    </div>
                    <div dir="rtl" className="ms-7 mt-5 ">
                        <div className=" text-xl mb-8 font-iran-sans-b dark:text-white ">
                            <p > ورود | ثبت نام </p>
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-300">
                            <p > سلام! </p>
                            <p className="mt-2" >  لطفا شماره موبایل یا ایمیل خود را وارد کنید </p>
                        </div>
                    </div>
                    <div className="py-2 px-6 mt-4">
                        <form>
                            <input
                                type="text"
                                className="border border-gray-400 rounded-md p-3 w-full  text-sm"
                                placeholder="شماره یا ایمیل را وارد کنید"
                                dir="rtl"
                            />
                            <button type="submit" className="w-full mt-3 p-3 text-sm border rounded-md  border-white bg-red-500 text-white dark:text-black"> ورود </button>
                        </form>
                    </div>
                    <div>
                        <p className="text-xs text-center mt-3 dark:text-white">
                            ورود شما به معنی پذیرش
                            <a href=" " className="text-sky-400 dark:text-sky-600"> شرایط دیجی کالا </a>
                            و
                            <a href=" " className="text-sky-400 dark:text-sky-600">قوانین حریم خصوصی </a>
                            است
                        </p>
                    </div>
                </div>
                <button className=" border border-white rounded-md  mt-3 text-sm  py-2 px-8 bg-black text-white dark:text-black dark:bg-red-500 dark:border-0" onClick={()=>setIsDak(!isDark)}> تغییر  </button>
            </div>
        </div>

    )
}

export default Login;

