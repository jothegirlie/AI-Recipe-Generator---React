import chef from "/src/assets/chef.jpg"

export default function Header(){

    return(
        <header>
         <img src={chef} alt="" />
         <h1>Chef Claude</h1>

        </header>
    )
}