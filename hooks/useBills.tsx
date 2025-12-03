import api from "@/lib/axios";
import { ApiError } from "@/types/Backend";
import { IBillResponse } from "@/types/Bill";
import { AxiosError, AxiosResponse } from "axios";
import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { useErrorOverlay } from "./useErrorOverlay";
import { useWarningOverlay } from "./usewarning";

export interface IBill {
    inputType: string;
    scannedString: string;
    ref: string;
    penalty_0_amount: number;
    penalty_1_amount: number;
    penalty_2_amount: number;
    max_penalty: number;
    penalty: number; // 0 | 1 | 2
}

interface IBills {
    scannedBills: IBill[];
    sum(): number;
    loading: boolean,
    saveNewBill(scannedString: string): void;
    getBarcode(base64: string): void;
    deleteBill(scannedString: string): void;
}

const BillsContext = createContext<IBills | undefined>(undefined);

export const BillsProvider = ({ children }: { children: ReactNode }) => {
    const [scannedBills, setScannedBills] = useState<IBill[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const { show } = useErrorOverlay();
    const { showWarning } = useWarningOverlay();

    const addBill = (bill: IBill) => {
        setScannedBills(prev => [...prev, bill]);
    };


    const sum = () => {
        return scannedBills.reduce((total, bill) => {
            switch (bill.penalty) {
                case 0:
                    return total + bill.penalty_0_amount;
                case 1:
                    return total + bill.penalty_1_amount;
                case 2:
                    return total + bill.penalty_2_amount;
                default:
                    return total;
            }
        }, 0);
    };

    const alreadyScanned = (scannedString: string) => {
        return scannedBills.some(bill => bill.scannedString === scannedString);
    };

    const saveNewBill = async (scannedString: string) => {
        if (alreadyScanned(scannedString)) {
            showWarning("Bill Already Scanned");
            return;
        };
        api.get(`service/fetch-bill-info?string=${scannedString}`)
            .then((response: AxiosResponse<IBillResponse>) => {
                let data = response.data.data;
                if (response.data.success) {
                    addBill(data);
                    showWarning(`Scanned Succesfull: ${data.ref}`);
                }
            })
            .catch((err: AxiosError<ApiError>) => {
                let error = err.response?.data.error;
                show({
                    title: error?.message || "Unknown",
                    details: typeof error?.details === "string"
                        ? error.details
                        : JSON.stringify(error?.details, null, 2) || "Funtional Error"
                });
            })
    };

    const getBarcode = async (base64: string) => {
        console.log("Sending image to server for barcode extraction...");
        api.post("/service/fetch-barcode-info", { image: base64 })
            .then((response: AxiosResponse<IBillResponse>) => {
                console.log(response.data);
            })
            .catch((err: AxiosError<ApiError>) => {
                let error = err.response?.data.error;
                show({
                    title: error?.message || "Unknown",
                    details: typeof error?.details === "string"
                        ? error.details
                        : JSON.stringify(error?.details, null, 2) || "Funtional Error"
                });
            })
    }

    const deleteBill = (scannedString: string) => {
        setScannedBills((prev) =>
            prev.filter((bill) => bill.scannedString !== scannedString)
        );
        showWarning("Bill deleted");
    };


    const value: IBills = useMemo(
        () => ({
            scannedBills,
            sum,
            loading,
            getBarcode,
            deleteBill,
            saveNewBill,
        }),
        [scannedBills]
    );

    return (
        <BillsContext.Provider value={value}>
            {children}
        </BillsContext.Provider>
    );
};


export const useScannedBills = () => {
    const ctx = useContext(BillsContext);
    if (!ctx) {
        throw new Error("useScannedBills must be used inside a <BillsProvider>");
    }
    return ctx;
};