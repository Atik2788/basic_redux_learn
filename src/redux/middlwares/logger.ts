const logger = (state) => (next) => (action) =>{
    console.group(action.type);
    console.info(state.getState());
    // console.log(action);
    const result =  next(action);
    console.info("Next state", state.getState());
    console.groupEnd();
    return result;
}

export default logger;