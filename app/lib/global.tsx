import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function toastInfo(msg: string) {
  toast.info(msg, {
    position: "top-center",
    autoClose: 1500,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });
}

export function toastSuccess(msg: string) {
  toast.success(msg, {
    position: "top-center",
    autoClose: 1500,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });
}

export function toastWarning(msg: string) {
  toast.warning(msg, {
    position: "top-center",
    autoClose: 1500,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });
}

export function toastError(msg: string) {
  toast.error(msg, {
    position: "top-center",
    autoClose: 1500,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });
}

export function convertTimestampToString(timestampInSeconds: number): string {
  // Convert timestamp in seconds to a Date object
  const dtObj = new Date(timestampInSeconds * 1000);

  // Format the Date object to a desired string format
  // You can customize the format string here
  const formattedString = dtObj.toLocaleString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  return formattedString;
}

export const convertBytes = (bytes: number): string => {
  const kilobyte = bytes / 1000000;
  return `${kilobyte} MB`;
};

export const getTools = (type: string) => {
  let name = "";
  if (type == "code_interpreter") name = "Code Interpreter";
  if (type == "retrieval") name = "Retrieval";
  return name;
};
