import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useTelegram from './useTelegram';

export default function useCatalogBack(to) {
    const {tg} = useTelegram();
    const navigate = useNavigate();

    useEffect(() => {
        const goBack = () => navigate(to);
        tg.onEvent('backButtonClicked', goBack);
        tg.BackButton.show();

        return () => tg.offEvent('backButtonClicked', goBack);
    }, [navigate, tg, to]);
}
