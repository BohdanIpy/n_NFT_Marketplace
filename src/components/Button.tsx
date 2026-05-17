

const Button = ({btnName, classStyles, handleClick} : {btnName: string, classStyles?: string, handleClick: () => void }) => {
    return (
        <button 
            type="button" 
            className={`nft-gradient cursor-pointer text-sm minlg:text-lg py-2.5 px-5 font-poppins font-semibold text-white transition-all hover:shadow-lg ${classStyles}`}
            onClick={handleClick}
        >
            {btnName}
        </button>
    );
}

export default Button;

