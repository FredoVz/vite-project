//Props Refactor
//Gunakan destructurig, ternary operator
export default function Header2({ name }) {
    return <h1>Belajar react bareng {name ? name : 'Fredo'} 🚀 </h1>;
}