import { H3Event } from "#imports";
import { ApiResponse } from "../types/auth";

//========== sucess ========

export const sendSuccess = <T>(
  event: H3Event,
  data: T,
  message = "Success",
  statusCode = 200,
): ApiResponse<T> => {
  setResponseStatus(event, statusCode);
  return {
    status: true,
    statusCode,
    message,
    data,
  };
};

//============= Error ======

export const throwApiError = (
  event: H3Event,
  statusCode: number,
  message: string,
  fatal:false
) => {
  throw createError({
    statusCode,
    statusMessage: message,
    data: {
      status: false,
      statusCode,
      message,
    },
    fatal
  });
};
