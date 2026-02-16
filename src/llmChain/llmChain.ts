import { StringOutputParser } from "@langchain/core/output_parsers";
import { PromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";
import {LLMChain} from "@langchain/classic/chains"
import dotenv from 'dotenv';

dotenv.config();

const generatePropmt = async (course: string, count: number) =>{
    const promptTemplate = new PromptTemplate({
    template: 'Dscribe the importance of learning {course} in {count} words',
    inputVariables:["course", "count"]
});

// const formatedPropmt = await promptTemplate.format({
//     course,
//     count
// });

// console.log('formated prompt is', formatedPropmt);

const llm = new ChatOpenAI({
    temperature: 1
});

const outputParser = new StringOutputParser();

// const llmLegacy = new LLMChain({
//     prompt: promptTemplate,
//     llm,
//     outputParser
// });

const lcelChain = promptTemplate.pipe(llm).pipe(outputParser)

// const answer =  await llmLegacy.invoke({
//     course,
//     count
// });

//LCEL chain
const answer = await lcelChain.invoke({
    course,
    count
})

console.log('answer is', answer)
};

generatePropmt('Gen AI',  40);