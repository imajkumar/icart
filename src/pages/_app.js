import { Fragment } from "react";
import Head from "next/head";
import { wrapper } from "@store/index";
import 'react-tippy/dist/tippy.css';
import "@assets/scss/style.scss";

const Wokiee = ({ Component, pageProps }) => {
    return (
        <Fragment>
            <Head>
                <title>Wokiee - React Next JS Multipurpose eCommerce Template</title>
            </Head>
            <Component {...pageProps} />
        </Fragment>
    );
}

export default wrapper.withRedux(Wokiee);
