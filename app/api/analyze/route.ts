import Groq from "groq-sdk";
import { NextResponse } from "next/server";


const groq = new Groq({

apiKey: process.env.GROQ_API_KEY,

});



export async function POST(request:Request){


try{


const {text}=await request.json();



const completion =
await groq.chat.completions.create({


model:"llama-3.1-8b-instant",


messages:[


{

role:"system",

content:`

You are a privacy security AI assistant.

The input contains ONLY anonymized placeholders.

Examples:
[PERSON]
[EMAIL]
[PHONE]
[PERSONAL_ID]

The original personal information was removed before AI processing.

Create a privacy report:

1. Privacy Risk Level
2. Protected data categories
3. Security recommendations

Important:
Do NOT claim that you saw original names, emails, phones or IDs.

Explain that the user's data was protected before AI analysis.

`

},


{

role:"user",

content:text

}


]


});



return NextResponse.json({

result:
completion.choices[0].message.content

});



}

catch(error:any){


return NextResponse.json({

error:error.message

},

{

status:500

});


}


}