import { useState, type SubmitEvent } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

let postacie1: Postac[]=[];
interface Postac {

  imiePostaci: string;
  rasa: string;
  klasa: string;
  poziom:number;
  opis:string;
  czyPubliczna?:boolean;

}

function App() {
let postac:Postac={
    imiePostaci:"",
    poziom:-1,
    opis:"",  
    rasa:"",
    klasa:"",
    czyPubliczna:true
};
const[formularz,ustawFormularz]=useState(postac);
const[postacie,ustawpostacie]=useState(postacie1);
const[blad,ustawblad]=useState('');
function handleSubmit(event:SubmitEvent){
    event.preventDefault();
    console.log(formularz);
    if(formularz.imiePostaci!="" && formularz.poziom!=-1 && formularz.opis!="" && formularz.rasa!="")
    {ustawpostacie([...postacie,formularz]);
    console.log("bum");}
}
  return (
    <div>
    <form onSubmit={handleSubmit}>
        <label htmlFor="imiePostaci">Imię postaci:</label>
        <input type="text" name="imiePostaci" id="imiePostaci" onBlur={(event)=>{
            if(event.target.value.length<3){ustawblad("ZA MALE IMIE");}
            else if(event.target.value.length>20){ustawblad("ZA dlugie IMIE");}
            else ustawblad('');}} 
            onChange={(e)=>{if(e.target.value.length>3 && e.target.value.length<20)ustawFormularz(prev=>({...prev,imiePostaci:e.target.value}))}}/>
        <br /><br />
        <label htmlFor="rasa">Rasa:</label>
        <select name="rasa" id="rasa" onBlur={(e)=>{if(e.target.value=="brak")ustawblad(blad+"brak rasy");else ustawblad('');}} onChange={(e)=>{if(e.target.value!="brak")ustawFormularz(prev=>({...prev,rasa:e.target.value}))}}>
            <option value="brak">Wybierz opcje</option>
            <option value="Człowiek">Człowiek</option>
            <option value="Elf">Elf</option>
            <option value="Krasnolud">Krasnolud</option>[]
            <option value="Ork">Ork</option>
        </select>
        <br /><br />
        <label htmlFor="klasa">Klasa:</label>
        <select name="klasa" id="klasa" onBlur={(e)=>{if(e.target.value=="brak")ustawblad(blad+"brak klasy");else ustawblad('');}} onChange={(e)=>{if(e.target.value!="brak")ustawFormularz(prev=>({...prev,klasa:e.target.value}))}}>
            <option value="brak">Wybierz opcje</option>
            <option value="Wojownik">Wojownik</option>
            <option value="Mag">Mag</option>
            <option value="Łucznik">Łucznik</option>
        </select>
        <br /><br />
        <label htmlFor="poziom">Poziom:</label>
        <input type="number" name="poziom" id="poziom" onBlur={(e)=>{if(parseInt(e.target.value)>100 || parseInt(e.target.value)<1)ustawblad(blad+"zly poziom");else ustawblad("")}}onChange={(e)=>{if(parseInt(e.target.value)<100&&parseInt(e.target.value)>1)ustawFormularz(prev=>({...prev,poziom:parseInt(e.target.value)}))} }/>
        <br /><br />
        <label htmlFor="opis">Opis:</label>
        <textarea name="opis" id="opis" onBlur={(e)=>{if(e.target.value.length>200 )ustawblad(blad+" za dlugi opis");else ustawblad("")}} onChange={(e)=>{if(e.target.value.length<200 )ustawFormularz(prev=>({...prev,opis:e.target.value}))}}></textarea>
        <br /><br />
        <input type="checkbox" name="czyPubliczne" id="czyPubliczne" defaultChecked onChange={(e)=>ustawFormularz(prev=>({...prev,czyPubliczna:e.target.checked}))} /><label htmlFor="czyPubliczne" >Postać publiczna</label>
        <br /><br />
        <button type="submit">Wyślij</button>
    </form>
    {postacie.map(pos=>(<p>Imie:{pos.imiePostaci} Rasa:{pos.rasa} Klasa:{pos.klasa} Poziom:{pos.poziom} Opis{pos.opis} {pos.czyPubliczna&& <span>Postać publiczna</span>}</p>))}
    {blad}
    </div>
  );
}

export default App;