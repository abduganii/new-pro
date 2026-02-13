interface IGetNextPageParam{
    total:number,
    currentPage:number,
    limit:number
}
export const getNextPage =({total,currentPage,limit}:IGetNextPageParam)=>{
    const  totlePage = Math.ceil(total / limit)
    if (currentPage < totlePage) {
        return currentPage + 1;
      } else {
        return null;
      }
}