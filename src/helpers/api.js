import axios from 'axios';

// const backendUrl = 'http://localhost:3000/api/vocabs/';
const backendUrl = 'https://vocab-server-74bt.onrender.com/api/vocabs/';

export const viewAllVocabs = async () => {
    try {
        const response = await axios.get(backendUrl);
        return response.data;
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const createNewVocab = async (word) => {
    try {
        const response = await axios.post(backendUrl, word);
        return response.data;
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const viewVocabById = async (id) => {
    try {
        const response = await axios.get(backendUrl + id);
        return response.data;
    }
    catch (error) {
        console.error(error);
        return null;
    }
};

export const updateVocabById = async (id, word) => {
    try {
        const response = await axios.put(backendUrl + id, word);
        return response.data;           
    } catch (error) {
        console.error(error);
        return null;
    }   
};

export const deleteVocabById = async (id) => {
    try {
        const response = await axios.delete(backendUrl + id); 
        return response.data;           
    } catch (error) {
        console.error(error);
        return null;
    }
};

export const getRandomVocabs = async () => {
    try {
        const response = await axios.get(backendUrl + "random");
        return response.data;
    } catch (error) {
        console.error(error);
        return null;
    }
};
