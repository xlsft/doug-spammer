//{"userId":"8ed8f2a6-f29b-434a-bda3-a49c416ca8c0","gameId":"12","status":"finished"}
import ky from 'npm:ky'

const sleep = (ms: number) => new Promise(_ => setTimeout(_, ms))

enum StatusEnum {
    unfinished = 0,
    finished = 1,
    'half-finished' = 2
}

type Status = 'finished' | 'unfinished' | 'half-finished'

type Response = {
    success: boolean
    myGameId: number
    myStatus: Status
    message: string
}

type ResponseGet = {
    success: boolean
    message: string
    allStatuses: Record<number, Status>
}

const matrix = [
    1, 1, 1, 0, 0, 0, 0, 0, 0, 0,
    1, 0, 1, 1, 1, 1, 1, 1, 1, 0,
    0, 1, 1, 0, 0, 0, 0, 0, 0, 1,
    1, 0, 1, 1, 1, 1, 1, 1, 1, 0,
    1, 1, 1, 0, 0, 0, 0, 0, 0, 0,
]

while (true) { try {
    await sleep(1000)
    const status = (await ky.get<ResponseGet>('https://ufo50.dougdoug.com/api/status').json()).allStatuses
    for (let id = 0; id < 50; id++) {
        const newStatus = matrix[id] ? "finished" : "unfinished"
        if (status[id] === newStatus) { console.log(`skip ${id}, already "${status[id]}"`); continue}
        const response = await ky.post<Response>('https://ufo50.dougdoug.com/api/status', {
            json: {
                "userId": "8ed8f2a6-f29b-434a-bda3-a49c416ca8c0",
                "gameId": id,
                "status": matrix[id] ? "finished" : "unfinished"
            }
        }).json()
        console.log(response)
    }

    if (Object.values(status).every((v, i) => StatusEnum[v] === matrix[i])) console.log('!!!!!!!!!!! MATRIX DRAWN !!!!!!!!!!!')
} catch (e) { await sleep(1000 * 60 * 5); console.warn(e) }}