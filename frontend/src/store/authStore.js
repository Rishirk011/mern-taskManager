import {create} from 'zustand';
import API_BASE_URL from '../utils/api';


const useAuthStore = create((set)=>({
    user:JSON.parse(localStorage.getItem('user')) || null,
    token:localStorage.getItem('token') || null,
    error:null,

    registerUser:async (userName,email,password) => {
        set({error:null});
        try{
            const response = await fetch(`${API_BASE_URL}usercollections/register`,{
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({userName,email,password})
            });

            if(!response.ok) throw new Error("failed to register");

            const data = await response.json();

            set({user:data, token:data.token});
            
            localStorage.setItem('token',data.token);
            localStorage.setItem('user',JSON.stringify(data));

            set({token:data.token,error:null,user:data});
            
        }
        catch(err){
            set({error:err.message})
        }
    },

    loginUser:async (email,password) => {
        set({error:null});
        try{
            const response = await fetch(`${API_BASE_URL}usercollections/login`,{
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({email,password})
            });

            if(!response.ok) throw new Error("failed to login");
            
            const data = await response.json();
            
            
            localStorage.setItem('token',data.token);
            localStorage.setItem('user',JSON.stringify(data));
            set({token:data.token,error:null,user:data});
            
        }
        catch(err){
            console.log(err.message);
        }
    },

    logOut: () => {
        set({ user: null, token: null });
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }

}))

export default useAuthStore;