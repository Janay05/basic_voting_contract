// This uses the Stacks Connect library we included in the HTML
const { connect, openContractCall, callReadOnlyFunction } = StacksConnect;

// DOM elements
const connectWalletBtn = document.getElementById('connect-wallet');
const voteYesBtn = document.getElementById('vote-yes');
const voteNoBtn = document.getElementById('vote-no');
const getVotesBtn = document.getElementById('get-votes');
const yesCountSpan = document.getElementById('yes-count');
const noCountSpan = document.getElementById('no-count');

// Contract details (replace with your local deployment details)
const DEPLOYER_ADDRESS = 'ST8PQMKX2XTXCW0077HYEPT6ZAKT7TD96HS86FH4';
const CONTRACT_NAME = 'voting';

const userSession = new connect.UserSession();

// --- 1. Connect Wallet ---
connectWalletBtn.onclick = () => {
    connect.showConnect({
        userSession,
        appDetails: {
            name: 'Basic Voting App',
            icon: window.location.origin + '/favicon.ico',
        },
        onFinish: () => window.location.reload(),
    });
};

// --- 2. Call Public Functions (Transactions) ---
voteYesBtn.onclick = async () => {
    openContractCall({
        contractAddress: DEPLOYER_ADDRESS,
        contractName: CONTRACT_NAME,
        functionName: 'vote-yes',
        functionArgs: [],
        onFinish: data => console.log('Vote Yes TX:', data),
    });
};

voteNoBtn.onclick = async () => {
    openContractCall({
        contractAddress: DEPLOYER_ADDRESS,
        contractName: CONTRACT_NAME,
        functionName: 'vote-no',
        functionArgs: [],
        onFinish: data => console.log('Vote No TX:', data),
    });
};

// --- 3. Call Read-Only Function ---
getVotesBtn.onclick = async () => {
    const result = await callReadOnlyFunction({
        contractAddress: DEPLOYER_ADDRESS,
        contractName: CONTRACT_NAME,
        functionName: 'get-vote-counts',
        functionArgs: [],
        senderAddress: DEPLOYER_ADDRESS,
    });
    
    // The result from Clarity is a bit complex, we need to decode it
    const yesVotes = result.value['yes-votes'].value;
    const noVotes = result.value['no-votes'].value;

    yesCountSpan.innerText = yesVotes.toString(); // Display the number
    noCountSpan.innerText = noVotes.toString();
};

// Simple check to see if user is already signed in
if (userSession.isUserSignedIn()) {
    connectWalletBtn.innerText = 'Wallet Connected';
}