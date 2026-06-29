/* ==========================================
            ELEMENTS
========================================== */

const welcomePage = document.getElementById("welcome");
const letterPage = document.getElementById("letter");
const proposalPage=document.getElementById("proposal");
const certificatePage = document.getElementById("certificate");

const marryYes=document.getElementById("marryYes");

const marryNo=document.getElementById("marryNo");

const quizPage=document.getElementById("quiz");

const question=document.getElementById("question");

const questionNumber=document.getElementById("questionNumber");

const progressBar=document.getElementById("progressBar");

const funnyMessage=document.getElementById("funnyMessage");

const yesButton=document.getElementById("yesButton");

const noButton=document.getElementById("noButton");

const openButton = document.getElementById("openButton");
const continueButton = document.getElementById("continueButton");

const envelope = document.getElementById("envelope");
const typedLetter = document.getElementById("typedLetter");
const galleryPage = document.getElementById("gallery");

const galleryImage = document.getElementById("galleryImage");

const galleryCaption = document.getElementById("galleryCaption");

const nextMemory = document.getElementById("nextMemory");


/* ==========================================
            LETTER
========================================== */

const letterText = `Dear Silly ❤️,

I know this is probably unexpected...

But I wanted to make something just for you.

Not because it's a special occasion...

Not because it's our anniversary...

Simply because you deserve to be reminded how much you mean to me.

Thank you for making me laugh.

Thank you for always listening to me.

Thank you for being my safe place.

Thank you for loving me.

I honestly couldn't ask for a better person.

Now...

I have a few important questions for you.

I hope you're ready.

Love,

Your Girl ❤️`;


/* ==========================================
        TYPEWRITER EFFECT
========================================== */

let index = 0;

function typeLetter(){

    if(index < letterText.length){

        typedLetter.innerHTML =
            letterText.substring(0,index) +
            '<span class="cursor"></span>';

        index++;

        setTimeout(typeLetter,35);

    }else{

        typedLetter.innerHTML = letterText;

    }

}
const questions=[

"Do you love me the most? ❤️",

"Will you always choose me? 🥹",

"Will you cuddle me forever? 🧸",

"Will you keep making me laugh? 😂",

"Will you always protect me? ❤️",

"Will you travel the world with me? ✈️",

"Will you marry me someday? 💍",

"Will you stay my Silly forever? ❤️"

];

let currentQuestion=0;

function loadQuestion(){

    question.innerHTML=

        questions[currentQuestion];

    questionNumber.innerHTML=

        `Question ${currentQuestion+1} of ${questions.length}`;

    progressBar.style.width=

        ((currentQuestion)/questions.length)*100+"%";

}
const replies=[

"Wrong answer 😏",

"Nice try, Silly 😂",

"That's illegal 🚫",

"You know the answer ❤️",

"Only YES works 🤭",

"Think again 😌",

"Are you sureeee? 🥺"

];

const memories = [

    "images/photo1.jpeg",

    "images/photo2.jpeg",

    "images/photo3.jpeg",

    "images/photo4.jpeg"

];

const captions = [

    "The day that became one of my favorite memories ❤️",

    "I still smile every time I look at this picture 🥹",

    "Thank you for always making me laugh 😂",

    "I can't wait to make thousands more memories with you ❤️"

];

let memoryIndex=0;

let noCounter=0;
noButton.addEventListener("mouseenter",()=>{

    const x=Math.random()*

    (window.innerWidth-220);

    const y=Math.random()*

    (window.innerHeight-120);

    noButton.style.position="fixed";

    noButton.style.left=x+"px";

    noButton.style.top=y+"px";

    funnyMessage.innerHTML=

        replies[noCounter%replies.length];

    noCounter++;

    yesButton.style.transform=

        `scale(${1+noCounter*.08})`;

});


/* ==========================================
        OPEN ENVELOPE
========================================== */

openButton.addEventListener("click",()=>{

    envelope.style.transform="scale(1.25) rotate(12deg)";

    envelope.innerHTML="💖";

    setTimeout(()=>{

        welcomePage.classList.remove("active");

        letterPage.classList.add("active");

        index=0;

        typedLetter.innerHTML="";

        typeLetter();

    },800);

});



/* ==========================================
      CONTINUE BUTTON
========================================== */

continueButton.addEventListener("click",()=>{

    letterPage.classList.remove("active");

    quizPage.classList.add("active");

    loadQuestion();

});

yesButton.addEventListener("click",()=>{

    createBurst();

    currentQuestion++;

    if(currentQuestion==questions.length){

        quizPage.classList.remove("active");

galleryPage.classList.add("active");

showMemory();
const proposalLines = [

    "You've already become my favorite person ❤️",

    "My safest place 🥹",

    "My biggest blessing ✨",

    "My forever Silly ❤️",

    "So there's only one question left..."

];

let proposalIndex = 0;

function typeProposal(){

    const proposalText = document.getElementById("proposalText");

    proposalText.innerHTML = "";

    proposalIndex = 0;

    function nextLine(){

        if(proposalIndex < proposalLines.length){

            proposalText.innerHTML +=
                proposalLines[proposalIndex] + "<br><br>";

            proposalIndex++;

            setTimeout(nextLine, 1200);

        }

    }

    nextLine();

}

return;

    }

    loadQuestion();

});

function createBurst(){

    for(let i=0;i<20;i++){

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        heart.style.left=

            (window.innerWidth/2)+"px";

        heart.style.top=

            (window.innerHeight/2)+"px";

        heart.style.fontSize="28px";

        heart.style.pointerEvents="none";

        heart.style.transition="1s";

        document.body.appendChild(heart);

        const angle=Math.random()*360;

        const distance=120+Math.random()*150;

        setTimeout(()=>{

            heart.style.transform=

            `translate(

            ${Math.cos(angle*Math.PI/180)*distance}px,

            ${Math.sin(angle*Math.PI/180)*distance}px)

            scale(.2)`;

            heart.style.opacity=0;

        });

        setTimeout(()=>{

            heart.remove();

        },1000);

    }

}
function showMemory(){

    galleryImage.style.opacity=0;

    setTimeout(()=>{

        galleryImage.src=memories[memoryIndex];

        galleryCaption.innerHTML=captions[memoryIndex];

        galleryImage.style.opacity=1;

    },250);

}
nextMemory.addEventListener("click",()=>{

    memoryIndex++;

    if(memoryIndex>=memories.length){

       galleryPage.classList.remove("active");

proposalPage.classList.add("active");
typeProposal();

        return;

    }

    showMemory();

});
/* ==========================================
        PROPOSAL BUTTONS
========================================== */

marryYes.addEventListener("click", () => {

    createBurst();

    setTimeout(() => {

        proposalPage.classList.remove("active");

        certificatePage.classList.add("active");

    }, 700);

});

marryNo.addEventListener("mouseenter", () => {

    const x = Math.random() * (window.innerWidth - 220);

    const y = Math.random() * (window.innerHeight - 120);

    marryNo.style.position = "fixed";

    marryNo.style.left = x + "px";

    marryNo.style.top = y + "px";

});