import connectionDb from '@/lib/mongoosedb'
import user from '@/models/user'
import { NextResponse } from 'next/server'
export async function POST(request) {
    try{
        await connectionDb();
        const {name,email}=await request.json();
        const newUser=new user({name,email});
        await newUser.save()
        return NextResponse.json(newUser,{status:201})
    }
    catch(err){
        console.log(err);
    }
}