import axios from 'axios';
import React, { useEffect } from 'react';
import useAuth from './useAuth';
import { useNavigate } from 'react-router';

const AxiosSecure=axios.create({
    baseURL:'http://localhost:3000'
})

const useAxiosSecure = () => {
    const {user,logOut}=useAuth();
    const navigate=useNavigate();
    useEffect(()=>{

        //intercept req
         const reqInterceptor= AxiosSecure.interceptors.request.use(config=>{
            config.headers.Authorization=`Bearer ${user?.accessToken}`
            return config
        })

        //interceptor response
        const resInterceptor=AxiosSecure.interceptors.response.use((response)=>{
            return response;
        },(error)=>{
            console.log(error);
            const statusCode=error.status;
            if(statusCode===401|| statusCode===403){
                logOut()
                .then(()=>{

                    navigate('/login')

                })

            }
            return Promise.reject(error)

        })

        return ()=>{
    AxiosSecure.interceptors.request.eject(reqInterceptor);
    AxiosSecure.interceptors.request.eject(resInterceptor);
}
    },[user])
    return AxiosSecure;
};

export default useAxiosSecure;