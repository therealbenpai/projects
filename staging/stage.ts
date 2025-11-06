import $ from "jquery";

enum GameType {
    CUSTOM,
    BEGINNER,
    INTERMEDIATE,
    EXPERT
}

interface SquareDataSerializeObj {
    value: number;
    isRevealed: boolean;
    isFlagged: boolean;
    isMarked: boolean;
}

interface SquareDataItems {
    value: number;
    flagged: boolean;
    marked: boolean;
    revealed: boolean;
}

interface SquareDataMethods {
    addToValue(addedValue: number): void;
    isMine(): boolean;
    isFlagged(): boolean;
    isMarked(): boolean;
    isRevealed(): boolean;
    isHidden(): boolean;
    getRow(): number;
    getCol(): number;
    getValue(): number;
    setRevealed(rev: boolean): void;
    plantMine(): void;
    unplantMine(): void;
    setClass(newClass: string): void;
    reveal1(): boolean;
    flag(animation?: boolean): void;
    _showFlagAnimation(animation?: boolean): void;
    serializeToObj(fmt?: boolean): void;
    deserializeFromObj(base: SquareDataSerializeObj): void;
}

interface TimeManagerItems {
    timeLeft: number;
    tick: number;
    /** Timeout Identifier */
    timerID: number;
}

interface TimeManagerMethods {
    tickClock(): void;
    setTimeCounter(): void;
    start(): void;
    stop(): void;
    getTime(): number;
    setTime(newTick: number): void;
}

interface MinesweeperExport {
    version: 1,
    gameTypeId: GameType,
    numRows: number,
    numCols: number,
    numMines: number,
    gridObj: SquareDataSerializeObj[][],
    time: number
}

type MinesweeperOptions = Pick<MinesweeperExport, "gameTypeId" | "numRows" | "numCols" | "numMines">;

interface MinesweeperClassItems {
    gameType: GameType;
    rows: number;
    cols: number;
    mines: number;
    zoom: number;
    ended: string;
    /** Grid Object */
    grid: { rows: number; cols: number; mines: number; };
    /** if "ae" in newGame exists, is true. Otherwise, is false */
    aeExists: boolean;
    /** Number of mines for the newGame function */
    newGameMines: number;
    /** Number of non-mines for the newGame function */
    freeSpaces: number;
    /** Grid Management Varible */
    squares: SquareData<Minesweeper>[][];
    /** Array containing the square pressed/hovered */
    hoverSquares: SquareData<Minesweeper>[];
    /** Time Varible */
    timeKeeper: TimeManager<Minesweeper>;
    /** Game Over Varible */
    over: boolean;
    /** Playing Varible */
    playing: boolean;
    /** Backup Grid Managment */
    backupGrid: SquareDataSerializeObj[][];
    /** Game ID */
    gameID: string;
    /** tests if the browser is compatable */
    browserCompatible: boolean;
    /** Mouse Press Tracker */
    mouseTrackerA: boolean;
    /** Mouse Press Tracker */
    mouseTrackerB: boolean;
    /** Mouse Press Tracker */
    mouseTrackerC: boolean;
    /** Gusture Tracker */
    gestureTracker: boolean;
    /** Likely First-Press protection */
    firstPress: boolean;
}

interface MinesweeperClassMethods {
    newGame(gridData?: SquareDataSerializeObj[][], importObj?: Partial<MinesweeperExport>): void;
    resize(newSize: number): void;
    hasStartedPlaying(): boolean;
    export_(): string;
    isImportable(importString: string): boolean;
    import_(importString: string): void;
    setZoom(zoom: number): void;
    zoomMargin(zoom: number): number;
    gameSettingString(): string;
    genGrid(): void;
    mineLayer(ab?: SquareData<Minesweeper>[][]): void;
    getGrid(fmt?: boolean): SquareDataSerializeObj[][];
    setO(): void;
    checkMineLayer(ag: SquareData<Minesweeper>[][]): number;
    gameIDGen(): void;
    updateMines(): void;
    numSeg(Y: number): readonly [string | number, number, number];
    gameDeath(Y: SquareData<Minesweeper>[]): void;
    gameWin(): void;
    squareTest(elem: HTMLElement): boolean;
    mousePressTest(Z: MouseEvent): { left: boolean; right: boolean; };
    classSetter2(square: SquareData<Minesweeper>, notFlag: string, marked: string): void;
    classSetter3(square: SquareData<Minesweeper>, notFlag: string, marked: string): void;
    Setup(): void;
}

interface ISquareData extends SquareDataItems, SquareDataMethods { }

interface ITimeManager extends TimeManagerItems, TimeManagerMethods { }

interface IMinesweeperClass extends MinesweeperClassItems, MinesweeperClassMethods { }

class SquareData<Parent extends Minesweeper> implements ISquareData {
    parent: Parent
    value: number = 0;
    flagged: boolean = false;
    marked: boolean = false;
    revealed: boolean = false;
    row: number;
    col: number;
    pushed: boolean = false;
    constructor(ad: number, z: number, parent: Parent) {
        this.parent = parent;
        this.row = ad;
        this.col = z;
    }
    addToValue(addedValue: number) {
        this.value += addedValue;
    }
    isMine() {
        return this.value < 0;
    }
    isFlagged() {
        return this.flagged;
    }
    isMarked() {
        return this.marked;
    }
    isRevealed() {
        return this.revealed;
    }
    isHidden() {
        return this.row < 1 || this.row > this.parent.rows || this.col < 1 || this.col > this.parent.cols
    }
    getRow() {
        return this.row;
    }
    getCol() {
        return this.col;
    }
    getValue() {
        return Math.max(0, this.value);
    }
    setRevealed(rev: boolean) {
        this.revealed = rev;
    }
    plantMine() {
        this.value = -10;
        this.parent.squares[this.row - 1][this.col - 1].addToValue(1);
        this.parent.squares[this.row - 1][this.col].addToValue(1);
        this.parent.squares[this.row - 1][this.col + 1].addToValue(1);
        this.parent.squares[this.row][this.col - 1].addToValue(1);
        this.parent.squares[this.row][this.col + 1].addToValue(1);
        this.parent.squares[this.row + 1][this.col - 1].addToValue(1);
        this.parent.squares[this.row + 1][this.col].addToValue(1);
        this.parent.squares[this.row + 1][this.col + 1].addToValue(1)
    }
    unplantMine() {
        this.value = 0;
        this.parent.squares[this.row - 1][this.col - 1].addToValue(-1);
        this.parent.squares[this.row - 1][this.col].addToValue(-1);
        this.parent.squares[this.row - 1][this.col + 1].addToValue(-1);
        this.parent.squares[this.row][this.col - 1].addToValue(-1);
        this.parent.squares[this.row][this.col + 1].addToValue(-1);
        this.parent.squares[this.row + 1][this.col - 1].addToValue(-1);
        this.parent.squares[this.row + 1][this.col].addToValue(-1);
        this.parent.squares[this.row + 1][this.col + 1].addToValue(-1)
    }
    setClass(newClass: string) {
        document.getElementById([this.row, this.col].join("_"))!.className = newClass;
    }
    reveal1() {
        let ag, ah;
        const ai: SquareData<Parent>[] = [];
        ai.push(this);
        this.pushed = true;
        while (ai.length > 0) {
            ag = ai.pop()!;
            if (!ag.isRevealed() && !ag.isFlagged()) {
                if (ag.isMine()) {
                    return false
                } else {
                    if (!ag.isFlagged()) {
                        ag.setClass("square open" + ag.getValue());
                        ag.setRevealed(true);
                        if (!ag.isHidden() && --this.parent.freeSpaces == 0) {
                            this.parent.gameWin();
                            return true
                        }
                        if (ag.getValue() == 0 && !ag.isHidden()) {
                            for (let ae = -1; ae <= 1; ae++) {
                                for (let af = -1; af <= 1; af++) {
                                    ah = this.parent.squares[ag.getRow() + ae][ag.getCol() + af];
                                    if (!ah.pushed && !ah.isHidden() && !ah.isRevealed()) {
                                        ai.push(ah as never);
                                        ah.pushed = true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        this.parent.setO();
        return true
    }
    flag(animation?: boolean) {
        if (!this.revealed) {
            if (this.flagged) {
                if ($("#marks").attr("checked")) {
                    this.setClass("square question");
                    this.marked = true
                } else {
                    this.setClass("square blank");
                    if (animation) {
                        this._showFlagAnimation(true)
                    }
                }
                this.flagged = false;
                this.parent.newGameMines++;
                this.parent.updateMines()
            } else {
                if (this.marked) {
                    this.setClass("square blank");
                    this.marked = false
                } else {
                    this.setClass("square bombflagged");
                    this.flagged = true;
                    this.parent.newGameMines--;
                    this.parent.updateMines();
                    if (animation) {
                        this._showFlagAnimation()
                    }
                }
            }
            this.parent.setO()
        }
    }
    _showFlagAnimation(af?: boolean) {
        const al = $(`#${this.row}_${this.col}`)!;
        const ag = al.offset()!;
        const aj = ag.left + al.width()! / 2;
        const ai = ag.top + al.height()! / 2;
        const ao = 57 * this.parent.zoom * 1.75;
        const ah = 79 * this.parent.zoom * 1.75;
        let ae = {
            left: aj - ao / 2,
            top: ai - ah / 2,
            width: ao + "px",
            height: ah + "px",
            opacity: 0
        };
        let am = {
            left: aj,
            top: ai,
            width: "0",
            height: "0",
            opacity: 1
        };
        if (af)
            [ae, am] = [am, ae];
        const ak = $('<img src="flag.png" class="flag-animation"></div>').css(ae);
        $("body").append(ak);
        setTimeout(function () {
            ak.css(am)
        }, 0);
        setTimeout(function () {
            ak.remove()
        }, 500)
    }
    serializeToObj(fmt?: boolean) {
        if (fmt) {
            if ([this.revealed, this.flagged, this.marked].every(v => !v)) {
                return this.value
            } else {
                return [this.value, this.revealed ? 1 : 0, this.flagged ? 1 : 0, this.marked ? 1 : 0]
            }
        } else {
            return {
                value: this.value,
                isRevealed: this.revealed,
                isFlagged: this.flagged,
                isMarked: this.marked
            }
        }
    }
    deserializeFromObj(base: SquareDataSerializeObj) {
        this.value = base.value;
        this.revealed = base.isRevealed;
        this.flagged = base.isFlagged;
        this.marked = base.isMarked;
    }
}

class TimeManager<Parent extends Minesweeper> implements ITimeManager {
    timeLeft: number = 0;
    tick: number = 0;
    timerID: ReturnType<typeof setTimeout> = 0;
    parent: Parent;
    constructor(parent: Parent) {
        this.parent = parent;
    }
    tickClock() {
        this.timerID = setTimeout(
            this.tickClock,
            1e3 - ((new Date().getTime() - this.timeLeft) - (this.tick * 1e3))
        );
        this.tick++;
        this.setTimeCounter()
    }
    setTimeCounter() {
        const [hundred, ten, one] = this.parent.numSeg(this.tick);
        document.getElementById("seconds_hundreds")!.className = "time" + hundred;
        document.getElementById("seconds_tens")!.className = "time" + ten;
        document.getElementById("seconds_ones")!.className = "time" + one;
    }
    start() {
        this.timeLeft = new Date().getTime() - this.tick * 1e3;
        this.tickClock()
    }
    stop() {
        clearTimeout(this.timerID)
    }
    getTime() {
        return this.tick;
    }
    setTime(newTick: number) {
        this.tick = newTick;
        this.setTimeCounter();
    }
}

class Minesweeper implements IMinesweeperClass {
    gameType: GameType = GameType.EXPERT;
    rows: number = 16;
    cols: number = 30;
    mines: number = 99;
    zoom: number = 2;
    ended: string = "";
    grid: { rows: number; cols: number; mines: number; } = { rows: 16, cols: 30, mines: 99 };
    aeExists: boolean = false;
    newGameMines: number = 0;
    freeSpaces: number = 0;
    squares: SquareData<Minesweeper>[][] = [];
    hoverSquares: SquareData<Minesweeper>[] = [];
    timeKeeper: TimeManager<Minesweeper>;
    over: boolean = false;
    playing: boolean = false;
    backupGrid: SquareDataSerializeObj[][] = [];
    gameID: string = "";
    browserCompatible: boolean = false;
    mouseTrackerA: boolean = false;
    mouseTrackerB: boolean = false;
    mouseTrackerC: boolean = false;
    gestureTracker: boolean = false;
    firstPress: boolean = false;
    getOpts: () => MinesweeperOptions;
    setOpts: (opts: MinesweeperOptions) => void;
    isMouseDownForCtrlClick: boolean = false;
    hoveredSquareId: string = "";
    constructor(
        getOpts: () => MinesweeperOptions,
        setOpts: (opts: MinesweeperOptions) => void,
    ) {
        this.timeKeeper = new TimeManager(this);
        this.getOpts = getOpts;
        this.setOpts = setOpts;
        this.Setup();
    }

    newGame(gridData?: SquareDataSerializeObj[][], importObj?: Partial<MinesweeperExport>) {
        this.ended = ""
        const aa = this.gameSettingString();
        const Z = this.getOpts();
        this.gameType = importObj!.gameTypeId ?? Z.gameTypeId;
        this.rows = importObj!.numRows ?? Z.numRows;
        this.cols = importObj!.numCols ?? Z.numCols;
        this.mines = importObj!.numMines ?? Z.numMines;
        this.zoom = 2;
        const changed = (this.gameSettingString() != aa);
        this.setZoom(this.zoom);
        if (changed) this.genGrid();
        this.mineLayer(gridData as never);
        this.setO();
        this.aeExists = !!gridData;
        this.newGameMines = this.mines;
        this.freeSpaces = (this.rows * this.cols) - this.mines;
        for (const col of this.squares) {
            for (const square of col) {
                if (square.isFlagged()) {
                    square.setClass("square bombflagged");
                    this.newGameMines--;
                } else {
                    if (square.isMarked()) square.setClass("square question");
                    else {
                        if (square.isRevealed()) {
                            square.setClass("square open" + square.getValue());
                            if (!square.isHidden()) this.freeSpaces--;
                        }
                        else square.setClass("square blank");
                    }
                }
            }
        }
        this.timeKeeper.stop();
        if (!this.aeExists) this.timeKeeper.setTime(0);
        else if (importObj && typeof importObj.time !== "undefined") this.timeKeeper.setTime(importObj.time);
        this.updateMines();
        this.over = false;
        this.playing = false;
        this.mouseTrackerA = false;
        this.mouseTrackerB = false;
        this.mouseTrackerC = false;
        this.isMouseDownForCtrlClick = false;
        this.gestureTracker = false;
        this.firstPress = false;
        $("#face")[0].className = "facesmile";
        this.hoveredSquareId = ""
    }
    resize(newSize: number) {
        const newMargin = this.zoomMargin(newSize);
        this.setZoom(newSize);
        $("#game-container").removeClass("getGrid" + this.zoom * 100).addClass(`getGrid${newSize * 100}`);
        $("#face").css({ "margin": `auto ${Math.floor(newMargin)}px` });
        this.zoom = newSize;
    }
    hasStartedPlaying() {
        return this.playing;
    }
    export_() {
        const Y = {
            version: 1,
            gameTypeId: this.gameType,
            numRows: this.rows,
            numCols: this.cols,
            numMines: this.mines,
            gridObj: this.getGrid(true),
            time: this.timeKeeper.getTime()
        };
        this.firstPress = true;
        return btoa(JSON.stringify(Y))
    }
    isImportable(importString: string) {
        try {
            const importObj = JSON.parse(atob(importString));
            return importObj.version === 1
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (err) {
            return false
        }
    }
    import_(importString: string) {
        const importObj = JSON.parse(atob(importString));
        let af, ad;
        const grid: SquareDataSerializeObj[][] = [];
        for (let row = 0; row <= importObj.numRows + 1; row++) {
            grid[row] = [];
            for (let col = 0; col <= importObj.numCols + 1; col++) {
                af = importObj.gridObj[row][col];
                if (typeof af === "number") {
                    ad = {
                        value: af,
                        isRevealed: false,
                        isFlagged: false,
                        isMarked: false
                    }
                } else {
                    ad = {
                        value: af[0],
                        isRevealed: af[1] === 1,
                        isFlagged: af[2] === 1,
                        isMarked: af[3] === 1
                    }
                }
                grid[row][col] = ad
            }
        }
        const ab = {
            gameTypeId: importObj.gameTypeId,
            numRows: importObj.numRows,
            numCols: importObj.numCols,
            numMines: importObj.numMines,
            time: importObj.time
        };
        this.setOpts({
            gameTypeId: importObj.gameTypeId,
            numRows: importObj.numRows,
            numCols: importObj.numCols,
            numMines: importObj.numMines
        });
        this.newGame(grid, ab)
    }
    setZoom(zoom: number) {
        $("#game-container, #game").width(zoom * (this.cols * 16 + 20));
        $("#game").height(zoom * (this.rows * 16 + 30 + 26 + 6))
    }
    zoomMargin(zoom: number) {
        return (zoom * this.cols * 16 - 6 * Math.ceil(zoom * 13) - zoom * 2 * 6 - zoom * 26) / 2
    }
    gameSettingString() {
        return [this.rows, this.cols, this.mines].join("_");
    }
    genGrid() {
        let ab, Y;
        const Z = [];
        const aa = this.zoomMargin(this.zoom);
        Z.push('<div class="bordertl"></div>');
        for (Y = 0; Y < this.cols; Y++) {
            Z.push('<div class="bordertb"></div>')
        }
        Z.push('<div class="bordertr"></div>');
        Z.push(
            '<div class="borderlrlong"></div>',
            '<div class="time0" id="mines_hundreds"></div>',
            '<div class="time0" id="mines_tens"></div>',
            '<div class="time0" id="mines_ones"></div>',
            `<div class="facesmile" style="margin-left:${Math.floor(aa)}px; margin-right: ${Math.ceil(aa)}px;" id="face"></div>`,
            '<div class="time0" id="seconds_hundreds"></div>',
            '<div class="time0" id="seconds_tens"></div>',
            '<div class="time0" id="seconds_ones"></div>',
            '<div class="borderlrlong"></div>'
        );
        Z.push('<div class="borderjointl"></div>');
        for (Y = 0; Y < this.cols; Y++) {
            Z.push('<div class="bordertb"></div>')
        }
        Z.push('<div class="borderjointr"></div>');
        for (ab = 1; ab <= this.rows; ab++) {
            Z.push('<div class="borderlr"></div>');
            for (Y = 1; Y <= this.cols; Y++) {
                Z.push('<div class="square blank" id="', ab, "_", Y, '"></div>')
            }
            Z.push('<div class="borderlr"></div>')
        }
        Z.push('<div class="borderbl"></div>');
        for (Y = 0; Y < this.cols; Y++) {
            Z.push('<div class="bordertb"></div>')
        }
        Z.push('<div class="borderbr"></div>');
        for (Y = 0; Y <= this.cols + 1; Y++) {
            Z.push('<div class="square blank" style="display: none;" id="', 0, "_", Y, '"></div>')
        }
        for (Y = 0; Y <= this.cols + 1; Y++) {
            Z.push('<div class="square blank" style="display: none;" id="', this.rows + 1, "_", Y, '"></div>')
        }
        for (ab = 1; ab <= this.rows; ab++) {
            Z.push('<div class="square blank" style="display: none;" id="', ab, "_", 0, '"></div>');
            Z.push('<div class="square blank" style="display: none;" id="', ab, "_", this.cols + 1, '"></div>')
        }
        $("#game").html(Z.join(""))
    }
    mineLayer(ab?: SquareData<Minesweeper>[][]) {
        this.squares = [];
        for (let Z = 0; Z <= this.rows + 1; Z++) {
            this.squares[Z] = [];
            for (let Y = 0; Y <= this.cols + 1; Y++) {
                this.squares[Z][Y] = new SquareData(Z, Y, this)
            }
        }
        if (ab)
            this.checkMineLayer(ab)
        else {
            let ac = 0;
            while (ac < this.mines) {
                const Z = Math.floor(Math.random() * this.rows) + 1;
                const Y = Math.floor(Math.random() * this.cols) + 1;
                const aa = this.squares[Z][Y];
                if (!aa.isMine()) {
                    aa.plantMine();
                    ac++
                }
            }
        }
    }
    getGrid(fmt?: boolean) {
        const grid: SquareDataSerializeObj[][] = [];
        for (let row = 0; row <= this.rows + 1; row++) {
            grid[row] = [];
            for (let col = 0; col <= this.cols + 1; col++) {
                const ac = this.squares[row][col];
                grid[row][col] = ac.serializeToObj(!!fmt) as SquareDataSerializeObj;
            }
        }
        return grid;
    }
    setO() {
        this.grid = {
            rows: this.rows,
            cols: this.cols,
            mines: this.mines
        };
    }
    checkMineLayer(ag: SquareData<Minesweeper>[][]) {
        let mines = 0;
        for (let row = 1; row <= this.rows; row++) {
            for (let col = 1; col <= this.cols; col++) {
                const [square1, square2] = [ag, this.squares].map(a => a[row][col]);
                if (square1.isMine()) {
                    square2.plantMine();
                    mines++
                }
            }
        }
        return mines;
    }
    gameIDGen() {
        this.gameID = "";
        const letters = (new Array(26)).map((_, i) => String.fromCharCode(i + 65));
        const Y = letters.concat(letters.map(l => l.toLowerCase()), "0123456789");
        for (let Z = 0; Z < 16; Z++) {
            this.gameID += Y[Math.floor(Math.random() * Y.length)]
        }
    }
    updateMines() {
        const Y = Math.max(0, this.newGameMines);
        const [aa, ab, ac] = this.numSeg(Y);
        $("#mines_hundreds").removeClass().addClass("time" + aa);
        $("#mines_tens").removeClass().addClass("time" + ab);
        $("#mines_ones").removeClass().addClass("time" + ac);
    }
    numSeg(Y: number) {
        Y = Math.min(Y, 999);
        const invert = Y ? -1 : 1;
        return [
            Y >= 0 ? Math.floor(Y / 100) : "-",
            Math.floor(((invert * Y) % 100) / 10),
            ((invert * Y) % 10)
        ] as const
    }

    gameDeath(Y: SquareData<Minesweeper>[]) {
        if (this.ended) {
            return
        }
        this.ended = 'lose'
        document.getElementById("face")!.className = "facedead";
        this.timeKeeper.stop();
        this.over = true;
        for (const col of this.squares) {
            columnloop:
            for (const square of col) {
                if (!square.isRevealed()) {
                    for (const square2 of Y) {
                        if (square == square2) {
                            square.setClass("square bombdeath");
                            continue columnloop
                        }
                    }
                    if (square.isMine() && !square.isFlagged()) {
                        square.setClass("square bombrevealed")
                    } else {
                        if (!square.isMine() && square.isFlagged()) {
                            square.setClass("square bombmisflagged")
                        }
                    }
                }
            }
        }
    }

    gameWin() {
        if (this.ended) {
            return
        }
        this.ended = 'win'
        document.getElementById("face")!.className = "facewin";
        this.timeKeeper.stop();
        this.over = true;
        this.newGameMines = 0;
        this.updateMines();
        for (const col of this.squares) {
            for (const square of col) {
                if (!square.isRevealed() && !square.isFlagged() && square.isMine()) {
                    square.setClass("square bombflagged")
                } else if (!square.isRevealed() && !square.isMine()) {
                    if (square.isFlagged()) {
                        square.flag()
                    }
                    square.setClass("square open" + square.getValue());
                    square.setRevealed(true);
                }
            }
        }
    }

    squareTest(elem: HTMLElement) {
        return elem.className.substring(0, 6) == "square"
    }
    mousePressTest(Z: MouseEvent) {
        const Y = {} as { left: boolean; right: boolean; };
        if (this.browserCompatible) {
            Y.left = Z.button == 1 || Z.button == 3 || Z.button == 4;
            Y.right = Z.button == 2 || Z.button == 3 || Z.button == 4
        } else {
            Y.left = Z.button == 0 || Z.button == 1;
            Y.right = Z.button == 2 || Z.button == 1
        }
        return Y
    }
    classSetter2(square: SquareData<Minesweeper>, notFlag: string, marked: string) {
        if (square.isRevealed()) return;
        if (square.isMarked()) square.setClass(marked);
        else if (!square.isFlagged()) square.setClass(notFlag);
    }
    classSetter3(square: SquareData<Minesweeper>, notFlag: string, marked: string) {
        for (let Y = -1; Y <= 1; Y++) {
            for (let Z = -1; Z <= 1; Z++) {
                this.classSetter2(this.squares[square.getRow() + Y][square.getCol() + Z], notFlag, marked)
            }
        }
    }
    Setup() {
        let aa = false;
        let ac: HTMLElement | undefined = undefined;
        // eslint-disable-next-line @typescript-eslint/no-this-alias
        const self = this;
        function faceSetter(ag: TouchEvent | MouseEvent) {
            if (ag.type === "touchmove") {
                return
            }
            const af = eleSelector(ag);
            document.getElementById("face")!.className = (af.id == "face") ? "facepressed" : "facesmile"
        }
        function eleSelector(af: TouchEvent | MouseEvent): HTMLElement {
            if (af instanceof TouchEvent) {
                const ag = af.changedTouches[0];
                return document.elementFromPoint(ag.clientX, ag.clientY) as HTMLElement;
            } else {
                return af.target as HTMLElement
            }
        }
        this.browserCompatible = false
        function markFunc1(ag: TouchEvent | MouseEvent) {
            if (ag.type === "touchmove") {
                return
            }
            const af = eleSelector(ag);
            if (af != ac && !self.mouseTrackerA) {
                const method = self.mouseTrackerC ? self.classSetter3 : self.classSetter2;
                if (ac) {
                    method.call(self, self.hoverSquares[Number(ac.id)], "square blank", "square question")
                } else if (self.squareTest(af)) {
                    method.call(self, self.hoverSquares[Number(af.id)], "square open0", "square questionpressed")
                }
            }
            ac = (self.squareTest(af)) ? af : undefined
        }
        this.browserCompatible = false
        $(document).on("gesturestart", function () {
            self.gestureTracker = true;
            scrollManager()
        });
        $(document).on("gestureend", function () {
            self.gestureTracker = false
        });
        $(document).on("scroll", scrollManager);
        function scrollManager() {
            if (ac) {
                self.classSetter2(self.hoverSquares[Number(ac.id)], "square blank", "square question");
                ac = undefined
            }
            if (!self.over) {
                document.getElementById("face")!.className = "facesmile"
            }
        }

        $(document).on('mousedown', function (e) {
            const ne = e as unknown as Omit<typeof e, 'target'> & { target: HTMLElement };
            const af = self.mousePressTest(e as unknown as MouseEvent);
            self.mouseTrackerB = af.left || self.mouseTrackerB;
            self.mouseTrackerC = af.right || self.mouseTrackerC;
            if (e.ctrlKey && self.squareTest(ne.target) && !self.over) {
                if (self.ended) return;
                self.hoverSquares[Number((ne.target as never as HTMLElement).id)].flag();
                self.isMouseDownForCtrlClick = true
            } else {
                if (self.mouseTrackerB) {
                    if (self.squareTest(ne.target) && !self.over) {
                        ne.preventDefault();
                        $(document).on("mousemove", (e) => markFunc1(e as unknown as MouseEvent));
                        document.getElementById("face")!.className = "faceooh";
                        ac = undefined;
                        markFunc1(ne as unknown as MouseEvent)
                    } else {
                        if ((ne.target as never as HTMLElement).id == "face") {
                            ne.preventDefault();
                            aa = true;
                            $(document).on("mousemove", (e) => faceSetter(e as unknown as MouseEvent));
                            document.getElementById("face")!.className = "facepressed"
                        }
                    }
                } else {
                    if (self.mouseTrackerC) {
                        if (self.squareTest(ne.target) && !self.over) {
                            if (self.ended) return;
                            self.hoverSquares[Number((ne.target as never as HTMLElement).id)].flag()
                        }
                        return false
                    }
                }
            }
        });

        $(document).on('mouseup', function (e) {
            const ne = e as unknown as Omit<typeof e, 'target'> & { target: HTMLElement };
            let ah;
            const af = self.mousePressTest(e as unknown as MouseEvent);
            self.isMouseDownForCtrlClick = false;
            if (self.isMouseDownForCtrlClick) {
                self.mouseTrackerB = false;
                self.mouseTrackerC = false;
                self.isMouseDownForCtrlClick = false;
                return
            }
            if (self.ended) {
                if ((e.target as never as HTMLElement).id == "face" && aa) {
                    self.newGame()
                    aa = false
                }
                else {
                    return
                }
            }
            if (af.left) {
                self.mouseTrackerB = false;
                $(document)
                    .off("mousemove", (e) => markFunc1(e as unknown as MouseEvent))
                    .off("mousemove", (e) => faceSetter(e as unknown as MouseEvent));
                if (aa || !self.over) {
                    document.getElementById("face")!.className = "facesmile"
                }
                if (self.squareTest(ne.target) && !self.over) {
                    ah = self.hoverSquares[Number((ne.target as never as HTMLElement).id)];
                    if (self.mouseTrackerC) {
                        self.mouseTrackerA = true;
                        self.classSetter3(
                            self.hoverSquares[Number((ne.target as never as HTMLElement).id)],
                            "square blank",
                            "square question"
                        );
                    } else {
                        if (!self.mouseTrackerA) {
                            if (!self.playing) {
                                self.checkMineLayer(ah as never)
                                self.playing = true
                            }
                            if (!ah.reveal1()) {
                                self.gameDeath([ah])
                            }
                        }
                        self.mouseTrackerA = false
                    }
                }
            }
            if (af.right) {
                self.mouseTrackerC = false;
                if (self.squareTest(ne.target) && !self.over) {
                    if (self.mouseTrackerB) {
                        ah = self.hoverSquares[Number((ne.target as never as HTMLElement).id)];
                        self.mouseTrackerA = true;
                        self.classSetter3(ah, "square blank", "square question");
                    } else {
                        self.mouseTrackerA = false
                    }
                    if (!self.over) {
                        document.getElementById("face")!.className = "facesmile"
                    }
                }
            }
        });

        $(document).on('keydown', function (ag) {
            if (ag.which !== 83 && self.ended) {
                ag.preventDefault()
                return
            }
            switch (ag.which) {
                case 32: // Space
                    ag.preventDefault()
                    self.hoverSquares[Number(self.hoveredSquareId)].flag();
                    break;
                case 68: // D
                    ag.preventDefault()
                    self.gameDeath([self.hoverSquares[Number(self.hoveredSquareId)]]);
                    break;
                case 70: // F
                    ag.preventDefault()
                    document.body.requestFullscreen();
                    break;
                case 83: // S
                    ag.preventDefault()
                    self.newGame();
                    break;
                case 192: // ~
                    ag.preventDefault()
                    self.gameWin();
                    break;
            }
        });

        $(document).on('contextmenu', (e) => e.preventDefault());
    }
}

function getGameTypeData(gameTypeId: GameType) {
    switch (gameTypeId) {
        case GameType.BEGINNER:
            return { numRows: 9, numCols: 9, numMines: 10 };
        case GameType.INTERMEDIATE:
            return { numRows: 16, numCols: 16, numMines: 40 };
        case GameType.EXPERT:
            return { numRows: 16, numCols: 30, numMines: 99 };
        default:
            return { numRows: 16, numCols: 30, numMines: 99 };
    }
}

function getOptions() {
    const gameTypeId: GameType =
        $("#custom").attr("checked") ? GameType.CUSTOM :
            $("#beginner").attr("checked") ? GameType.BEGINNER :
                $("#intermediate").attr("checked") ? GameType.INTERMEDIATE :
                    GameType.EXPERT;
    const { numRows, numCols, numMines } = gameTypeId === GameType.CUSTOM ? {
        numRows: Math.max(1, Math.min(99, parseInt($("#custom_height").val() as string, 10) || 20)),
        numCols: Math.max(8, Math.min(99, parseInt($("#custom_width").val() as string, 10) || 30)),
        numMines: Math.max(0, Math.min(
            (Math.max(1, Math.min(99, parseInt($("#custom_height").val() as string, 10) || 20)) *
                Math.max(8, Math.min(99, parseInt($("#custom_width").val() as string, 10) || 30)),
                parseInt($("#custom_mines").val() as string, 10) || Math.round(
                    (
                        Math.max(1, Math.min(99, parseInt($("#custom_height").val() as string, 10) || 20)) *
                        Math.max(8, Math.min(99, parseInt($("#custom_width").val() as string, 10) || 30))
                    ) / 5
                )
            ))),
    } : getGameTypeData(gameTypeId);

    return {
        gameTypeId: gameTypeId,
        numRows: numRows,
        numCols: numCols,
        numMines: numMines,
    };
}

function setOptions(options: MinesweeperOptions) {
    switch (options.gameTypeId) {
        case GameType.BEGINNER: $('#beginner').prop('checked', true); break;
        case GameType.INTERMEDIATE: $('#intermediate').prop('checked', true); break;
        case GameType.EXPERT: $('#expert').prop('checked', true); break;
        case GameType.CUSTOM:
            $('#custom').prop('checked', true);
            $('#custom_height').val(options.numRows);
            $('#custom_width').val(options.numCols);
            $('#custom_mines').val(options.numMines);
            break;
        default:
            break;
    }
}
let gameType: string = 'expert';
let hashParts, i;

const minesweeper = new Minesweeper(getOptions, setOptions);

if (!!location.hash && location.hash.length > 1) {
    hashParts = location.hash.substring(1).split('-');

    for (i = 0; i < hashParts.length; i++) {
        switch (hashParts[i]) {
            case 'beginner': gameType = 'beginner'; break;
            case 'intermediate': gameType = 'intermediate'; break;
        }
    }
}

$('#' + gameType).attr('checked', 1);

minesweeper.newGame();

$("#options-link, #options-close").click(function () {
    $("#options").toggle();
    $("#controls").hide();
    $("#import").hide();
    $("#export").hide();
});

$("#options-form").submit(function (e) {
    $("#options").hide();
    minesweeper.newGame();
    e.preventDefault();
});

$("#controls-link, #controls-close").click(function () {
    $("#options").hide();
    $("#controls").toggle();
    $("#import").hide();
    $("#export").hide();
});

$("#import-link, #import-close").click(function () {
    $("#options").hide();
    $("#controls").hide();
    $("#import").toggle();
    $("#export").hide();

    if ($('#import').is(':visible')) {
        $('#import input[type=submit]').prop('disabled', true);
        // trigger propertychange so "load game" button becomes enabled/disabled as needed
        $('#import textarea').select().trigger('propertychange');
    }
});

$('#import textarea').on('input propertychange', function (event) {
    const isImportable = minesweeper.isImportable(((event.target as HTMLTextAreaElement).value as string).trim());
    $('#import input[type=submit]').prop('disabled', !isImportable);
});

$("#import-form").on('submit', function (e) {
    $("#import").hide();
    minesweeper.import_(($('#import textarea').val() as string).trim());
    e.preventDefault();
});

$("#export-link, #export-close").on('click', function () {
    $("#options").hide();
    $("#controls").hide();
    $("#import").hide();
    $("#export").toggle();

    if ($('#export').is(':visible')) {
        $('#export textarea').val(minesweeper.export_()).select();
        const didCopySucceed = document.execCommand('copy');
        $('#export-message').text(didCopySucceed ? 'Game state copied to your clipboard!' : 'Copy game state to your clipboard:');
        $('#export-first-click-message').toggle(!minesweeper.hasStartedPlaying());
    }
});

$('#export textarea').on('mousedown', function (event) {
    if (document.activeElement === event.target) {
        return;
    }
    setTimeout(() => {
        $(event.target).trigger('select');
    }, 0);
});

$(document).on('keydown', function (e) {
    if (e.which == 27) { //escape
        $("#options, #display, #controls, #import, #export").hide();
    }
});

export default Minesweeper;