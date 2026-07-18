"use client";

import { useState } from "react";

export default function Home() {

  const [text, setText] = useState("");
  const [protectedText, setProtectedText] = useState("");
  const [found, setFound] = useState<string[]>([]);
  const [aiResult, setAiResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);



  function protectData() {

    let result = text;
    let detected: string[] = [];



    // EMAIL

    const emailRegex =
      /([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\.[a-zA-Z]+)/g;


    if (emailRegex.test(result)) {

      detected.push("📧 Email address");

    }


    result = result.replace(
      emailRegex,
      "[EMAIL]"
    );




    // PESEL / PERSONAL ID

    const idRegex = /\b\d{11}\b/g;


    if (idRegex.test(result)) {

      detected.push("🪪 Personal ID number");

    }


    result = result.replace(
      idRegex,
      "[PERSONAL_ID]"
    );





    // PHONE

    const phoneRegex = /\b\d{9}\b/g;


    if (phoneRegex.test(result)) {

      detected.push("📱 Phone number");

    }


    result = result.replace(
      phoneRegex,
      "[PHONE]"
    );





    // NAME

    const nameRegex =
      /\b[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]+ [A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]+\b/g;



    if (nameRegex.test(result)) {

      detected.push("👤 Person name");

    }


    result = result.replace(
      nameRegex,
      "[PERSON]"
    );





    // PRIVACY SCORE

    let privacyScore = 100;



    detected.forEach(item => {


      if(item.includes("Personal ID")) {

        privacyScore -= 25;

      }


      if(item.includes("Email")) {

        privacyScore -= 10;

      }


      if(item.includes("Phone")) {

        privacyScore -= 10;

      }


      if(item.includes("Person name")) {

        privacyScore -= 5;

      }


    });



    // bonus za anonimizację

    privacyScore += 20;



    if(privacyScore > 100){

      privacyScore = 100;

    }


    if(privacyScore < 0){

      privacyScore = 0;

    }





    setFound(detected);

    setProtectedText(result);

    setScore(privacyScore);

  }






  async function analyzeAI(){


    setLoading(true);

    setAiResult("");



    const response = await fetch(
      "/api/analyze",
      {

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body: JSON.stringify({

          text: protectedText

        })

      }
    );



    const data = await response.json();



    setAiResult(
      data.result || data.error
    );


    setLoading(false);


  }







  return (

    <main className="
      min-h-screen
      bg-gradient-to-br
      from-slate-900
      to-slate-700
      p-10
      text-black
    ">



      <div className="
        max-w-4xl
        mx-auto
        bg-white
        rounded-2xl
        shadow-xl
        p-8
      ">



        <h1 className="
          text-4xl
          font-bold
        ">
          🔒 Privacy Mask AI
        </h1>



        <p className="
          mt-3
          text-gray-700
        ">
          AI-powered privacy protection that analyzes sensitive data without exposing original information.
        </p>




        <textarea

          className="
            mt-6
            w-full
            h-48
            border
            rounded-xl
            p-4
          "

          placeholder="
          Paste private information here...
          "

          value={text}

          onChange={(e)=>setText(e.target.value)}

        />





        <button

          onClick={protectData}

          className="
            mt-4
            bg-black
            text-white
            px-6
            py-3
            rounded-xl
          "

        >

          🛡 Protect Data

        </button>







        {found.length > 0 && (

          <div className="
            mt-6
            bg-red-50
            border
            rounded-xl
            p-5
          ">


            <h2 className="font-bold text-xl">

              ⚠ Detected sensitive information

            </h2>



            <ul className="list-disc ml-6">

              {found.map(item=>(

                <li key={item}>
                  {item}
                </li>

              ))}

            </ul>


          </div>

        )}







        {protectedText && (

          <>


          <h2 className="
            text-2xl
            font-bold
            mt-8
          ">

            🔐 Anonymous data sent to AI

          </h2>




          <div className="
            mt-3
            bg-gray-100
            border
            rounded-xl
            p-4
          ">

            {protectedText}

          </div>






          <div className="
            mt-6
            bg-green-50
            border
            rounded-xl
            p-5
          ">



            <h2 className="font-bold text-xl">

              🛡 Privacy Score

            </h2>



            <p className="
              text-4xl
              font-bold
              mt-2
            ">

              {score}/100

            </p>



            <p className="mt-2">

              🟢 Safe processing mode enabled

            </p>


          </div>






          <button

            onClick={analyzeAI}

            className="
              mt-5
              bg-blue-600
              text-white
              px-6
              py-3
              rounded-xl
            "

          >

            🤖 Analyze with AI

          </button>



          </>

        )}







        {loading && (

          <p className="mt-5">

            🤖 AI analyzing anonymized data...

          </p>

        )}







        {aiResult && (

          <div className="
            mt-6
            bg-blue-50
            border
            rounded-xl
            p-5
            whitespace-pre-wrap
          ">



            <h2 className="
              text-xl
              font-bold
            ">

              🤖 AI Privacy Report

            </h2>



            <p className="mt-3">

              {aiResult}

            </p>


          </div>

        )}







        <div className="
          mt-8
          bg-purple-50
          border
          rounded-xl
          p-5
        ">



          <h2 className="
            text-xl
            font-bold
          ">

            🔐 Privacy Architecture

          </h2>




          <ol className="
            list-decimal
            ml-6
            mt-3
          ">


            <li>
              Sensitive information detected locally
            </li>


            <li>
              Personal data replaced with anonymous placeholders
            </li>


            <li>
              AI receives only anonymized information
            </li>


            <li>
              Original information never leaves the device
            </li>


          </ol>


        </div>





      </div>


    </main>

  );

}