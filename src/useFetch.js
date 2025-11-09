import { useState, useEffect } from 'react';

const useFetch = (url) => {
    //This is a custom hook.
    const [userData, setUserData] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [myerror, setmyError] = useState(null);

    useEffect(() => {
        setTimeout(() => {
            fetch(url)
            .then(res => {
                // console.log(res);
                if(!res.ok){
                    throw Error('Could not fetch data from that resource.');
                }
                return res.json();
            }).then(data => {
                // console.log(data);
                setUserData(data);
                setIsPending(false);
                setmyError(null);
            }).catch(err => {
                setIsPending(false);
                setmyError(err.message);
                console.log(err.message);
            });
        }, 1000);
    }, [url]);

    return {userData, isPending, myerror};
}

export default useFetch;
