import chitchatImg from '../assets/logo.svg';

export default function ChictChat() {
    return (
        <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-lg flex item-center space-x-4">
            <div className="shrink-0">
                <img className="h-12 w-12" src={chitchatImg} alt="ChitChat Logo"></img>
            </div>
            <div>
                <div className="text-xl font-medium text-black">ChitChat</div>
                <p className="text-gray-500">You have a new message!</p>
            </div>
        </div>
    );
};