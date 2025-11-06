<script setup lang="ts">

/*
<meta charset="utf-8">
    <meta name="google" content="notranslate">
    <meta http-equiv="Content-Language" content="en">
    <title>Minesweeper Offline - Play Free Offline Minesweeper that can be played on any PC</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=3.0, user-scalable=yes">
    <meta name="description"
        content="Free Offline Minesweeper in JavaScript. Play the classic game in Beginner, Intermediate, and Expert modes.">
*/

import $ from 'jquery';

enum GameType {
    CUSTOM,
    BEGINNER,
    INTERMEDIATE,
    EXPERT,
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
    version: 1;
    gameTypeId: GameType;
    numRows: number;
    numCols: number;
    numMines: number;
    gridObj: SquareDataSerializeObj[][];
    time: number;
}

type MinesweeperOptions = Pick<MinesweeperExport, 'gameTypeId' | 'numRows' | 'numCols' | 'numMines'>;

interface MinesweeperClassItems {
    gameType: GameType;
    rows: number;
    cols: number;
    mines: number;
    zoom: number;
    ended: string;
    /** Grid Object */
    grid: { rows: number; cols: number; mines: number };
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
    mousePressTest(Z: MouseEvent): { left: boolean; right: boolean };
    classSetter2(square: SquareData<Minesweeper>, notFlag: string, marked: string): void;
    classSetter3(square: SquareData<Minesweeper>, notFlag: string, marked: string): void;
    Setup(): void;
}

interface ISquareData extends SquareDataItems, SquareDataMethods {}

interface ITimeManager extends TimeManagerItems, TimeManagerMethods {}

interface IMinesweeperClass extends MinesweeperClassItems, MinesweeperClassMethods {}

class SquareData<Parent extends Minesweeper> implements ISquareData {
    parent: Parent;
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
        return this.row < 1 || this.row > this.parent.rows || this.col < 1 || this.col > this.parent.cols;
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
        this.parent.squares[this.row + 1][this.col + 1].addToValue(1);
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
        this.parent.squares[this.row + 1][this.col + 1].addToValue(-1);
    }
    setClass(newClass: string) {
        document.getElementById([this.row, this.col].join('_'))!.className = newClass;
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
                    return false;
                } else {
                    if (!ag.isFlagged()) {
                        ag.setClass('square open' + ag.getValue());
                        ag.setRevealed(true);
                        if (!ag.isHidden() && --this.parent.freeSpaces == 0) {
                            this.parent.gameWin();
                            return true;
                        }
                        if (ag.getValue() == 0 && !ag.isHidden()) {
                            for (let ae = -1; ae <= 1; ae++) {
                                for (let af = -1; af <= 1; af++) {
                                    ah = this.parent.squares[ag.getRow() + ae][ag.getCol() + af];
                                    if (!ah.pushed && !ah.isHidden() && !ah.isRevealed()) {
                                        ai.push(ah as never);
                                        ah.pushed = true;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        this.parent.setO();
        return true;
    }
    flag(animation?: boolean) {
        if (!this.revealed) {
            if (this.flagged) {
                if ($('#marks').attr('checked')) {
                    this.setClass('square question');
                    this.marked = true;
                } else {
                    this.setClass('square blank');
                    if (animation) {
                        this._showFlagAnimation(true);
                    }
                }
                this.flagged = false;
                this.parent.newGameMines++;
                this.parent.updateMines();
            } else {
                if (this.marked) {
                    this.setClass('square blank');
                    this.marked = false;
                } else {
                    this.setClass('square bombflagged');
                    this.flagged = true;
                    this.parent.newGameMines--;
                    this.parent.updateMines();
                    if (animation) {
                        this._showFlagAnimation();
                    }
                }
            }
            this.parent.setO();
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
            width: ao + 'px',
            height: ah + 'px',
            opacity: 0,
        };
        let am = {
            left: aj,
            top: ai,
            width: '0',
            height: '0',
            opacity: 1,
        };
        if (af) [ae, am] = [am, ae];
        const ak = $('<img src="flag.png" class="flag-animation"></div>').css(ae);
        $('body').append(ak);
        setTimeout(function () {
            ak.css(am);
        }, 0);
        setTimeout(function () {
            ak.remove();
        }, 500);
    }
    serializeToObj(fmt?: boolean) {
        if (fmt) {
            if ([this.revealed, this.flagged, this.marked].every((v) => !v)) {
                return this.value;
            } else {
                return [this.value, this.revealed ? 1 : 0, this.flagged ? 1 : 0, this.marked ? 1 : 0];
            }
        } else {
            return {
                value: this.value,
                isRevealed: this.revealed,
                isFlagged: this.flagged,
                isMarked: this.marked,
            };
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
        this.timerID = setTimeout(this.tickClock, 1e3 - (new Date().getTime() - this.timeLeft - this.tick * 1e3));
        this.tick++;
        this.setTimeCounter();
    }
    setTimeCounter() {
        const [hundred, ten, one] = this.parent.numSeg(this.tick);
        document.getElementById('seconds_hundreds')!.className = 'time' + hundred;
        document.getElementById('seconds_tens')!.className = 'time' + ten;
        document.getElementById('seconds_ones')!.className = 'time' + one;
    }
    start() {
        this.timeLeft = new Date().getTime() - this.tick * 1e3;
        this.tickClock();
    }
    stop() {
        clearTimeout(this.timerID);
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
    ended: string = '';
    grid: { rows: number; cols: number; mines: number } = { rows: 16, cols: 30, mines: 99 };
    aeExists: boolean = false;
    newGameMines: number = 0;
    freeSpaces: number = 0;
    squares: SquareData<Minesweeper>[][] = [];
    hoverSquares: SquareData<Minesweeper>[] = [];
    timeKeeper: TimeManager<Minesweeper>;
    over: boolean = false;
    playing: boolean = false;
    backupGrid: SquareDataSerializeObj[][] = [];
    gameID: string = '';
    browserCompatible: boolean = false;
    mouseTrackerA: boolean = false;
    mouseTrackerB: boolean = false;
    mouseTrackerC: boolean = false;
    gestureTracker: boolean = false;
    firstPress: boolean = false;
    getOpts: () => MinesweeperOptions;
    setOpts: (opts: MinesweeperOptions) => void;
    isMouseDownForCtrlClick: boolean = false;
    hoveredSquareId: string = '';
    constructor(getOpts: () => MinesweeperOptions, setOpts: (opts: MinesweeperOptions) => void) {
        this.timeKeeper = new TimeManager(this);
        this.getOpts = getOpts;
        this.setOpts = setOpts;
        this.Setup();
    }

    newGame(gridData?: SquareDataSerializeObj[][], importObj?: Partial<MinesweeperExport>) {
        this.ended = '';
        const aa = this.gameSettingString();
        const Z = this.getOpts();
        this.gameType = importObj!.gameTypeId ?? Z.gameTypeId;
        this.rows = importObj!.numRows ?? Z.numRows;
        this.cols = importObj!.numCols ?? Z.numCols;
        this.mines = importObj!.numMines ?? Z.numMines;
        this.zoom = 2;
        const changed = this.gameSettingString() != aa;
        this.setZoom(this.zoom);
        if (changed) this.genGrid();
        this.mineLayer(gridData as never);
        this.setO();
        this.aeExists = !!gridData;
        this.newGameMines = this.mines;
        this.freeSpaces = this.rows * this.cols - this.mines;
        for (const col of this.squares) {
            for (const square of col) {
                if (square.isFlagged()) {
                    square.setClass('square bombflagged');
                    this.newGameMines--;
                } else {
                    if (square.isMarked()) square.setClass('square question');
                    else {
                        if (square.isRevealed()) {
                            square.setClass('square open' + square.getValue());
                            if (!square.isHidden()) this.freeSpaces--;
                        } else square.setClass('square blank');
                    }
                }
            }
        }
        this.timeKeeper.stop();
        if (!this.aeExists) this.timeKeeper.setTime(0);
        else if (importObj && typeof importObj.time !== 'undefined') this.timeKeeper.setTime(importObj.time);
        this.updateMines();
        this.over = false;
        this.playing = false;
        this.mouseTrackerA = false;
        this.mouseTrackerB = false;
        this.mouseTrackerC = false;
        this.isMouseDownForCtrlClick = false;
        this.gestureTracker = false;
        this.firstPress = false;
        $('#face')[0].className = 'facesmile';
        this.hoveredSquareId = '';
    }
    resize(newSize: number) {
        const newMargin = this.zoomMargin(newSize);
        this.setZoom(newSize);
        $('#game-container')
            .removeClass('getGrid' + this.zoom * 100)
            .addClass(`getGrid${newSize * 100}`);
        $('#face').css({ margin: `auto ${Math.floor(newMargin)}px` });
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
            time: this.timeKeeper.getTime(),
        };
        this.firstPress = true;
        return btoa(JSON.stringify(Y));
    }
    isImportable(importString: string) {
        try {
            const importObj = JSON.parse(atob(importString));
            return importObj.version === 1;
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (err) {
            return false;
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
                if (typeof af === 'number') {
                    ad = {
                        value: af,
                        isRevealed: false,
                        isFlagged: false,
                        isMarked: false,
                    };
                } else {
                    ad = {
                        value: af[0],
                        isRevealed: af[1] === 1,
                        isFlagged: af[2] === 1,
                        isMarked: af[3] === 1,
                    };
                }
                grid[row][col] = ad;
            }
        }
        const ab = {
            gameTypeId: importObj.gameTypeId,
            numRows: importObj.numRows,
            numCols: importObj.numCols,
            numMines: importObj.numMines,
            time: importObj.time,
        };
        this.setOpts({
            gameTypeId: importObj.gameTypeId,
            numRows: importObj.numRows,
            numCols: importObj.numCols,
            numMines: importObj.numMines,
        });
        this.newGame(grid, ab);
    }
    setZoom(zoom: number) {
        $('#game-container, #game').width(zoom * (this.cols * 16 + 20));
        $('#game').height(zoom * (this.rows * 16 + 30 + 26 + 6));
    }
    zoomMargin(zoom: number) {
        return (zoom * this.cols * 16 - 6 * Math.ceil(zoom * 13) - zoom * 2 * 6 - zoom * 26) / 2;
    }
    gameSettingString() {
        return [this.rows, this.cols, this.mines].join('_');
    }
    genGrid() {
        let ab, Y;
        const Z = [];
        const aa = this.zoomMargin(this.zoom);
        Z.push('<div class="bordertl"></div>');
        for (Y = 0; Y < this.cols; Y++) {
            Z.push('<div class="bordertb"></div>');
        }
        Z.push('<div class="bordertr"></div>');
        Z.push(
            '<div class="borderlrlong"></div>',
            '<div class="time0" id="mines_hundreds"></div>',
            '<div class="time0" id="mines_tens"></div>',
            '<div class="time0" id="mines_ones"></div>',
            `<div class="facesmile" style="margin-left:${Math.floor(aa)}px; margin-right: ${Math.ceil(
                aa
            )}px;" id="face"></div>`,
            '<div class="time0" id="seconds_hundreds"></div>',
            '<div class="time0" id="seconds_tens"></div>',
            '<div class="time0" id="seconds_ones"></div>',
            '<div class="borderlrlong"></div>'
        );
        Z.push('<div class="borderjointl"></div>');
        for (Y = 0; Y < this.cols; Y++) {
            Z.push('<div class="bordertb"></div>');
        }
        Z.push('<div class="borderjointr"></div>');
        for (ab = 1; ab <= this.rows; ab++) {
            Z.push('<div class="borderlr"></div>');
            for (Y = 1; Y <= this.cols; Y++) {
                Z.push('<div class="square blank" id="', ab, '_', Y, '"></div>');
            }
            Z.push('<div class="borderlr"></div>');
        }
        Z.push('<div class="borderbl"></div>');
        for (Y = 0; Y < this.cols; Y++) {
            Z.push('<div class="bordertb"></div>');
        }
        Z.push('<div class="borderbr"></div>');
        for (Y = 0; Y <= this.cols + 1; Y++) {
            Z.push('<div class="square blank" style="display: none;" id="', 0, '_', Y, '"></div>');
        }
        for (Y = 0; Y <= this.cols + 1; Y++) {
            Z.push('<div class="square blank" style="display: none;" id="', this.rows + 1, '_', Y, '"></div>');
        }
        for (ab = 1; ab <= this.rows; ab++) {
            Z.push('<div class="square blank" style="display: none;" id="', ab, '_', 0, '"></div>');
            Z.push('<div class="square blank" style="display: none;" id="', ab, '_', this.cols + 1, '"></div>');
        }
        $('#game').html(Z.join(''));
    }
    mineLayer(ab?: SquareData<Minesweeper>[][]) {
        this.squares = [];
        for (let Z = 0; Z <= this.rows + 1; Z++) {
            this.squares[Z] = [];
            for (let Y = 0; Y <= this.cols + 1; Y++) {
                this.squares[Z][Y] = new SquareData(Z, Y, this);
            }
        }
        if (ab) this.checkMineLayer(ab);
        else {
            let ac = 0;
            while (ac < this.mines) {
                const Z = Math.floor(Math.random() * this.rows) + 1;
                const Y = Math.floor(Math.random() * this.cols) + 1;
                const aa = this.squares[Z][Y];
                if (!aa.isMine()) {
                    aa.plantMine();
                    ac++;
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
            mines: this.mines,
        };
    }
    checkMineLayer(ag: SquareData<Minesweeper>[][]) {
        let mines = 0;
        for (let row = 1; row <= this.rows; row++) {
            for (let col = 1; col <= this.cols; col++) {
                const [square1, square2] = [ag, this.squares].map((a) => a[row][col]);
                if (square1.isMine()) {
                    square2.plantMine();
                    mines++;
                }
            }
        }
        return mines;
    }
    gameIDGen() {
        this.gameID = '';
        const letters = new Array(26).map((_, i) => String.fromCharCode(i + 65));
        const Y = letters.concat(
            letters.map((l) => l.toLowerCase()),
            '0123456789'
        );
        for (let Z = 0; Z < 16; Z++) {
            this.gameID += Y[Math.floor(Math.random() * Y.length)];
        }
    }
    updateMines() {
        const Y = Math.max(0, this.newGameMines);
        const [aa, ab, ac] = this.numSeg(Y);
        $('#mines_hundreds')
            .removeClass()
            .addClass('time' + aa);
        $('#mines_tens')
            .removeClass()
            .addClass('time' + ab);
        $('#mines_ones')
            .removeClass()
            .addClass('time' + ac);
    }
    numSeg(Y: number) {
        Y = Math.min(Y, 999);
        const invert = Y ? -1 : 1;
        return [Y >= 0 ? Math.floor(Y / 100) : '-', Math.floor(((invert * Y) % 100) / 10), (invert * Y) % 10] as const;
    }

    gameDeath(Y: SquareData<Minesweeper>[]) {
        if (this.ended) {
            return;
        }
        this.ended = 'lose';
        document.getElementById('face')!.className = 'facedead';
        this.timeKeeper.stop();
        this.over = true;
        for (const col of this.squares) {
            columnloop: for (const square of col) {
                if (!square.isRevealed()) {
                    for (const square2 of Y) {
                        if (square == square2) {
                            square.setClass('square bombdeath');
                            continue columnloop;
                        }
                    }
                    if (square.isMine() && !square.isFlagged()) {
                        square.setClass('square bombrevealed');
                    } else {
                        if (!square.isMine() && square.isFlagged()) {
                            square.setClass('square bombmisflagged');
                        }
                    }
                }
            }
        }
    }

    gameWin() {
        if (this.ended) {
            return;
        }
        this.ended = 'win';
        document.getElementById('face')!.className = 'facewin';
        this.timeKeeper.stop();
        this.over = true;
        this.newGameMines = 0;
        this.updateMines();
        for (const col of this.squares) {
            for (const square of col) {
                if (!square.isRevealed() && !square.isFlagged() && square.isMine()) {
                    square.setClass('square bombflagged');
                } else if (!square.isRevealed() && !square.isMine()) {
                    if (square.isFlagged()) {
                        square.flag();
                    }
                    square.setClass('square open' + square.getValue());
                    square.setRevealed(true);
                }
            }
        }
    }

    squareTest(elem: HTMLElement) {
        return elem.className.substring(0, 6) == 'square';
    }
    mousePressTest(Z: MouseEvent) {
        const Y = {} as { left: boolean; right: boolean };
        if (this.browserCompatible) {
            Y.left = Z.button == 1 || Z.button == 3 || Z.button == 4;
            Y.right = Z.button == 2 || Z.button == 3 || Z.button == 4;
        } else {
            Y.left = Z.button == 0 || Z.button == 1;
            Y.right = Z.button == 2 || Z.button == 1;
        }
        return Y;
    }
    classSetter2(square: SquareData<Minesweeper>, notFlag: string, marked: string) {
        if (square.isRevealed()) return;
        if (square.isMarked()) square.setClass(marked);
        else if (!square.isFlagged()) square.setClass(notFlag);
    }
    classSetter3(square: SquareData<Minesweeper>, notFlag: string, marked: string) {
        for (let Y = -1; Y <= 1; Y++) {
            for (let Z = -1; Z <= 1; Z++) {
                this.classSetter2(this.squares[square.getRow() + Y][square.getCol() + Z], notFlag, marked);
            }
        }
    }
    Setup() {
        let aa = false;
        let ac: HTMLElement | undefined = undefined;
        // eslint-disable-next-line @typescript-eslint/no-this-alias
        const self = this;
        function faceSetter(ag: TouchEvent | MouseEvent) {
            if (ag.type === 'touchmove') {
                return;
            }
            const af = eleSelector(ag);
            document.getElementById('face')!.className = af.id == 'face' ? 'facepressed' : 'facesmile';
        }
        function eleSelector(af: TouchEvent | MouseEvent): HTMLElement {
            if (af instanceof TouchEvent) {
                const ag = af.changedTouches[0];
                return document.elementFromPoint(ag.clientX, ag.clientY) as HTMLElement;
            } else {
                return af.target as HTMLElement;
            }
        }
        this.browserCompatible = false;
        function markFunc1(ag: TouchEvent | MouseEvent) {
            if (ag.type === 'touchmove') {
                return;
            }
            const af = eleSelector(ag);
            if (af != ac && !self.mouseTrackerA) {
                const method = self.mouseTrackerC ? self.classSetter3 : self.classSetter2;
                if (ac) {
                    method.call(self, self.hoverSquares[Number(ac.id)], 'square blank', 'square question');
                } else if (self.squareTest(af)) {
                    method.call(self, self.hoverSquares[Number(af.id)], 'square open0', 'square questionpressed');
                }
            }
            ac = self.squareTest(af) ? af : undefined;
        }
        this.browserCompatible = false;
        $(document).on('gesturestart', function () {
            self.gestureTracker = true;
            scrollManager();
        });
        $(document).on('gestureend', function () {
            self.gestureTracker = false;
        });
        $(document).on('scroll', scrollManager);
        function scrollManager() {
            if (ac) {
                self.classSetter2(self.hoverSquares[Number(ac.id)], 'square blank', 'square question');
                ac = undefined;
            }
            if (!self.over) {
                document.getElementById('face')!.className = 'facesmile';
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
                self.isMouseDownForCtrlClick = true;
            } else {
                if (self.mouseTrackerB) {
                    if (self.squareTest(ne.target) && !self.over) {
                        ne.preventDefault();
                        $(document).on('mousemove', (e) => markFunc1(e as unknown as MouseEvent));
                        document.getElementById('face')!.className = 'faceooh';
                        ac = undefined;
                        markFunc1(ne as unknown as MouseEvent);
                    } else {
                        if ((ne.target as never as HTMLElement).id == 'face') {
                            ne.preventDefault();
                            aa = true;
                            $(document).on('mousemove', (e) => faceSetter(e as unknown as MouseEvent));
                            document.getElementById('face')!.className = 'facepressed';
                        }
                    }
                } else {
                    if (self.mouseTrackerC) {
                        if (self.squareTest(ne.target) && !self.over) {
                            if (self.ended) return;
                            self.hoverSquares[Number((ne.target as never as HTMLElement).id)].flag();
                        }
                        return false;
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
                return;
            }
            if (self.ended) {
                if ((e.target as never as HTMLElement).id == 'face' && aa) {
                    self.newGame();
                    aa = false;
                } else {
                    return;
                }
            }
            if (af.left) {
                self.mouseTrackerB = false;
                $(document)
                    .off('mousemove', (e) => markFunc1(e as unknown as MouseEvent))
                    .off('mousemove', (e) => faceSetter(e as unknown as MouseEvent));
                if (aa || !self.over) {
                    document.getElementById('face')!.className = 'facesmile';
                }
                if (self.squareTest(ne.target) && !self.over) {
                    ah = self.hoverSquares[Number((ne.target as never as HTMLElement).id)];
                    if (self.mouseTrackerC) {
                        self.mouseTrackerA = true;
                        self.classSetter3(
                            self.hoverSquares[Number((ne.target as never as HTMLElement).id)],
                            'square blank',
                            'square question'
                        );
                    } else {
                        if (!self.mouseTrackerA) {
                            if (!self.playing) {
                                self.checkMineLayer(ah as never);
                                self.playing = true;
                            }
                            if (!ah.reveal1()) {
                                self.gameDeath([ah]);
                            }
                        }
                        self.mouseTrackerA = false;
                    }
                }
            }
            if (af.right) {
                self.mouseTrackerC = false;
                if (self.squareTest(ne.target) && !self.over) {
                    if (self.mouseTrackerB) {
                        ah = self.hoverSquares[Number((ne.target as never as HTMLElement).id)];
                        self.mouseTrackerA = true;
                        self.classSetter3(ah, 'square blank', 'square question');
                    } else {
                        self.mouseTrackerA = false;
                    }
                    if (!self.over) {
                        document.getElementById('face')!.className = 'facesmile';
                    }
                }
            }
        });

        $(document).on('keydown', function (ag) {
            if (ag.which !== 83 && self.ended) {
                ag.preventDefault();
                return;
            }
            switch (ag.which) {
                case 32: // Space
                    ag.preventDefault();
                    self.hoverSquares[Number(self.hoveredSquareId)].flag();
                    break;
                case 68: // D
                    ag.preventDefault();
                    self.gameDeath([self.hoverSquares[Number(self.hoveredSquareId)]]);
                    break;
                case 70: // F
                    ag.preventDefault();
                    document.body.requestFullscreen();
                    break;
                case 83: // S
                    ag.preventDefault();
                    self.newGame();
                    break;
                case 192: // ~
                    ag.preventDefault();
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
    const gameTypeId: GameType = $('#custom').attr('checked')
        ? GameType.CUSTOM
        : $('#beginner').attr('checked')
        ? GameType.BEGINNER
        : $('#intermediate').attr('checked')
        ? GameType.INTERMEDIATE
        : GameType.EXPERT;
    const { numRows, numCols, numMines } =
        gameTypeId === GameType.CUSTOM
            ? {
                  numRows: Math.max(1, Math.min(99, parseInt($('#custom_height').val() as string, 10) || 20)),
                  numCols: Math.max(8, Math.min(99, parseInt($('#custom_width').val() as string, 10) || 30)),
                  numMines: Math.max(
                      0,
                      Math.min(
                          (Math.max(1, Math.min(99, parseInt($('#custom_height').val() as string, 10) || 20)) *
                              Math.max(8, Math.min(99, parseInt($('#custom_width').val() as string, 10) || 30)),
                          parseInt($('#custom_mines').val() as string, 10) ||
                              Math.round(
                                  (Math.max(1, Math.min(99, parseInt($('#custom_height').val() as string, 10) || 20)) *
                                      Math.max(
                                          8,
                                          Math.min(99, parseInt($('#custom_width').val() as string, 10) || 30)
                                      )) /
                                      5
                              ))
                      )
                  ),
              }
            : getGameTypeData(gameTypeId);

    return {
        gameTypeId: gameTypeId,
        numRows: numRows,
        numCols: numCols,
        numMines: numMines,
    };
}

function setOptions(options: MinesweeperOptions) {
    switch (options.gameTypeId) {
        case GameType.BEGINNER:
            $('#beginner').prop('checked', true);
            break;
        case GameType.INTERMEDIATE:
            $('#intermediate').prop('checked', true);
            break;
        case GameType.EXPERT:
            $('#expert').prop('checked', true);
            break;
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
            case 'beginner':
                gameType = 'beginner';
                break;
            case 'intermediate':
                gameType = 'intermediate';
                break;
        }
    }
}

$('#' + gameType).attr('checked', 1);

minesweeper.newGame();

$('#options-link, #options-close').click(function () {
    $('#options').toggle();
    $('#controls').hide();
    $('#import').hide();
    $('#export').hide();
});

$('#options-form').submit(function (e) {
    $('#options').hide();
    minesweeper.newGame();
    e.preventDefault();
});

$('#controls-link, #controls-close').click(function () {
    $('#options').hide();
    $('#controls').toggle();
    $('#import').hide();
    $('#export').hide();
});

$('#import-link, #import-close').click(function () {
    $('#options').hide();
    $('#controls').hide();
    $('#import').toggle();
    $('#export').hide();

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

$('#import-form').on('submit', function (e) {
    $('#import').hide();
    minesweeper.import_(($('#import textarea').val() as string).trim());
    e.preventDefault();
});

$('#export-link, #export-close').on('click', function () {
    $('#options').hide();
    $('#controls').hide();
    $('#import').hide();
    $('#export').toggle();

    if ($('#export').is(':visible')) {
        $('#export textarea').val(minesweeper.export_()).select();
        const didCopySucceed = document.execCommand('copy');
        $('#export-message').text(
            didCopySucceed ? 'Game state copied to your clipboard!' : 'Copy game state to your clipboard:'
        );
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
    if (e.which == 27) {
        //escape
        $('#options, #display, #controls, #import, #export').hide();
    }
});

const preventDef = (e: Event) => e.preventDefault();

interface Tab {
    id: string;
    title: string;
    content: string;
}

const Tabs: Tab[] = [
    { id: 'options', title: 'Game Options', content: '#options-form' },
    { id: 'controls', title: 'Controls', content: '#controls' },
    { id: 'import', title: 'Import Game', content: '#import-form' },
    { id: 'export', title: 'Export Game', content: '#export' },
];
</script>

<template>
    <div class="dark" style="margin-left: 0px">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" height="100%">
            <tbody>
                <tr>
                    <td class="outer-container" style="text-align: center">
                        <div class="inner-container" style="margin-left: auto; margin-right: auto">
                            <div id="center-column">
                                <div id="game-container" :style="{ width: '1000px' }">
                                    <div
                                        :style="{
                                            whiteSpace: 'nowrap',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            gap: '10px',
                                            padding: '10px 0',
                                        }"
                                    >
                                        <span
                                            v-for="tab in Tabs"
                                            :id="`${tab.id}-link`"
                                            :key="tab.id"
                                            :title="tab.title"
                                            >{{ tab.title }}</span
                                        >
                                        <button
                                            title="Fullscreen the minesweeper window"
                                            @click="$('body')[0]!.requestFullscreen()"
                                        >
                                            Fullscreen
                                        </button>
                                    </div>
                                    <div
                                        id="game"
                                        :style="{ width: '1000px', height: '636px' }"
                                        @contextmenu="preventDef"
                                        @drag="preventDef"
                                        @dragstart="preventDef"
                                    />

                                    <form id="options-form">
                                        <table id="options" cellspacing="0" cellpadding="2" class="dialog">
                                            <tbody>
                                                <tr class="dialog-title">
                                                    <td style="padding: 3px">Game</td>
                                                    <td colspan="3" style="padding: 3px; text-align: right">
                                                        <span
                                                            id="options-close"
                                                            class="dialog-close"
                                                            title="close this box"
                                                            >×</span
                                                        >
                                                    </td>
                                                </tr>
                                                <tr class="dialog-bar">
                                                    <td />
                                                    <td>Height</td>
                                                    <td>Width</td>
                                                    <td>Mines</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <label
                                                            ><input id="beginner" type="radio" name="field">
                                                            <strong>Beginner</strong></label
                                                        >
                                                    </td>
                                                    <td>9</td>
                                                    <td>9</td>
                                                    <td>10</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <label
                                                            ><input id="intermediate" type="radio" name="field">
                                                            <strong>Intermediate</strong></label
                                                        >
                                                    </td>
                                                    <td>16</td>
                                                    <td>16</td>
                                                    <td>40</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <label
                                                            ><input
                                                                id="expert"
                                                                type="radio"
                                                                name="field"
                                                                :checked="true"
                                                            >
                                                            <strong>Expert</strong></label
                                                        >
                                                    </td>
                                                    <td>16</td>
                                                    <td>30</td>
                                                    <td>99</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <label
                                                            ><input id="custom" type="radio" name="field">
                                                            Custom</label
                                                        >
                                                    </td>
                                                    <td>
                                                        <input
                                                            id="custom_height"
                                                            type="text"
                                                            value="20"
                                                            class="dialog-text-input"
                                                            onfocus="$('#custom').attr('checked', true);"
                                                        >
                                                    </td>
                                                    <td>
                                                        <input
                                                            id="custom_width"
                                                            type="text"
                                                            value="30"
                                                            class="dialog-text-input"
                                                            onfocus="$('#custom').attr('checked', true);"
                                                        >
                                                    </td>
                                                    <td>
                                                        <input
                                                            id="custom_mines"
                                                            type="text"
                                                            value="145"
                                                            class="dialog-text-input"
                                                            onfocus="$('#custom').attr('checked', true);"
                                                        >
                                                    </td>
                                                </tr>
                                                <tr class="dialog-bar">
                                                    <td>
                                                        <input
                                                            type="submit"
                                                            value="New Game"
                                                            class="dialogText"
                                                            style="vertical-align: middle"
                                                        >
                                                    </td>
                                                    <td colspan="3">
                                                        <label style="margin-bottom: 0"
                                                            ><input id="marks" type="checkbox"> Marks (?)</label
                                                        >
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </form>

                                    <table cellspacing="0" cellpadding="2" id="controls" class="dialog">
                                        <tbody>
                                            <tr class="dialog-title">
                                                <td>Controls</td>
                                                <td style="text-align: right">
                                                    <span
                                                        id="controls-close"
                                                        class="dialog-close"
                                                        title="close this box"
                                                        >×</span
                                                    >
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 6px"><strong>Desktop</strong></td>
                                                <td style="padding: 6px">
                                                    <ul>
                                                        <li><b>Left-click</b> an empty square to reveal it.</li>
                                                        <li>
                                                            <b>Right-click</b> (or <b>Ctrl+click</b>) an empty square to
                                                            flag it.
                                                        </li>
                                                        <li>
                                                            <b>Midde-click</b> (or <b>left+right click</b>) a number to
                                                            reveal<br />
                                                            its adjacent squares.
                                                        </li>
                                                        <li>
                                                            Press <b>space</b> bar while hovering over a square to
                                                            flag<br />it or reveal its adjacent squares.
                                                        </li>
                                                        <li>
                                                            Press <b>S</b> or click the smiley face to start a new game.
                                                        </li>
                                                        <li>Press <b>D</b> to self-destruct</li>
                                                        <li>Press <b>F</b> to Fullscreen</li>
                                                    </ul>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 6px; border-top: 1px solid @hexa">
                                                    <strong>Mobile</strong>
                                                </td>
                                                <td style="padding: 6px; border-top: 1px solid @hexa">
                                                    <ul>
                                                        <li><b>Tap</b> an empty square to reveal it.</li>
                                                        <li><b>Long-press</b> an empty square to flag it.</li>
                                                        <li><b>Tap</b> a number to reveal its adjacent squares.</li>
                                                    </ul>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>

                                    <form id="import-form">
                                        <table cellspacing="0" cellpadding="2" id="import" class="dialog">
                                            <tbody>
                                                <tr class="dialog-title">
                                                    <td>Import</td>
                                                    <td style="text-align: right">
                                                        <span
                                                            id="import-close"
                                                            class="dialog-close"
                                                            title="close this box"
                                                            >×</span
                                                        >
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colspan="2">
                                                        Paste exported game state:
                                                        <br />
                                                        <textarea
                                                            style="width: 240px; height: 40px; margin-top: 4px"
                                                        ></textarea>
                                                    </td>
                                                </tr>
                                                <tr class="dialog-bar">
                                                    <td colspan="2">
                                                        <input type="submit" value="Load Game" />
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </form>

                                    <table cellspacing="0" cellpadding="2" id="export" class="dialog">
                                        <tbody>
                                            <tr class="dialog-title">
                                                <td>Export</td>
                                                <td style="text-align: right">
                                                    <span id="export-close" class="dialog-close" title="close this box"
                                                        >×</span
                                                    >
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan="2">
                                                    <em id="export-message"></em>
                                                    <br />
                                                    <textarea
                                                        style="width: 240px; height: 40px; margin-top: 4px"
                                                    ></textarea>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
        <notice>
            <h1>Please close DevTools and/or use a PC</h1>
        </notice>
    </div>
</template>

<style lang="sass">
@hex0: #000
@hex1: #111
@hex2: #222
@hex3: #333
@hex4: #444
@hex5: #555
@hex6: #666
@hex7: #777
@hex8: #888
@hex9: #999
@hexa: #aaa
@hexb: #bbb
@hexc: #ccc
@hexd: #ddd
@hexe: #eee
@hexf: #fff
@ani1: top 0.3s, left 0.3s, width 0.3s, height 0.3s, opacity 0.3s

html
    height: 95%;

body
    margin-left: 0;
    margin-top: 15px;
    font-family: arial;
    font-size: 12px;
    height: 100%;

.dark
    background-color: black;
    color: @hex8;

label
    display: inline-block;
    margin-bottom: 3px;

.outer-container
    vertical-align: top;
    text-align: left;
    text-align: center;

.inner-container
    display: inline-block;
    text-align: left;

.left-column,
#center-column,
.right-column
    float: left;

.left-column
    margin-right: 10px;

.left-column,
.right-column
    width: 160px;

#game-container
    position: relative;
    margin-right: 20px;

#options-link,
#display-link,
#controls-link,
#import-link,
#export-link
    color: blue;
    text-decoration: underline;
    cursor: pointer;

.dark #options-link,
.dark #display-link,
.dark #controls-link,
.dark #import-link,
.dark #export-link,
.dark a
    color: #069;

#game
    background-color: silver;

.dark #game
    background-color: #7e7e7e;

.dialog
    background-color: @hexe;
    border: 1px solid @hex4;
    position: absolute;
    display: none;
    z-index: 1;

.dark .dialog
    background-color: @hexb;
    color: @hex4;

.dialog-title
    color: white;
    font-weight: bold;
    background-color: #06f;

.dark .dialog-title
    color: @hexa;
    background-color: #184292;

.dialog-bar
    background-color: @hexd;

.dark .dialog-bar
    background-color: @hexa;

#controls ul
    padding: 0 0 0 12px;
    margin: 0;

#controls li
    margin-bottom: 2px;

.dialog-close
    color: white;
    text-decoration: none;
    font-weight: bold;
    font-size: 20px;
    line-height: 15px;
    cursor: pointer;

.dark .dialog-close
    color: @hexa;

.dialog-text-input
    width: 30px;
    font-size: 12px;

.dialog td
    padding: 3px;
    white-space: nowrap;

.dialog input[type='checkbox'],
.dialog input[type='radio']
    margin: 0 3px 0 0;
    vertical-align: top;
    padding: 0;

#game div
    float: left;
    line-height: 0;
    font-size: 0;

.flag-animation {
    position: absolute;
    pointer-events: none;
    transition: @ani1;
    -webkit-transition: @ani1;
    -moz-transition: @ani1;
    -ms-transition: @ani1;
}

#game div {
    background-image: url('data:image/png;base64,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');
}

.dark #game div {
    background-image: url('data:image/png;base64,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');
}

.time0 {
    background-position: 0 0;
    width: 26px;
    height: 46px;
}

.time1 {
    background-position: -26px 0;
    width: 26px;
    height: 46px;
}

.time2 {
    background-position: -52px 0;
    width: 26px;
    height: 46px;
}

.time3 {
    background-position: -78px 0;
    width: 26px;
    height: 46px;
}

.time4 {
    background-position: -104px 0;
    width: 26px;
    height: 46px;
}

.time5 {
    background-position: -130px 0;
    width: 26px;
    height: 46px;
}

.time6 {
    background-position: -156px 0;
    width: 26px;
    height: 46px;
}

.time7 {
    background-position: -182px 0;
    width: 26px;
    height: 46px;
}

.time8 {
    background-position: -208px 0;
    width: 26px;
    height: 46px;
}

.time9 {
    background-position: -234px 0;
    width: 26px;
    height: 46px;
}

.time- {
    background-position: -260px 0;
    width: 26px;
    height: 46px;
}

.open0 {
    background-position: 0 -46px;
    width: 32px;
    height: 32px;
}

.open1 {
    background-position: -32px -46px;
    width: 32px;
    height: 32px;
}

.open2 {
    background-position: -64px -46px;
    width: 32px;
    height: 32px;
}

.open3 {
    background-position: -96px -46px;
    width: 32px;
    height: 32px;
}

.open4 {
    background-position: -128px -46px;
    width: 32px;
    height: 32px;
}

.open5 {
    background-position: -160px -46px;
    width: 32px;
    height: 32px;
}

.open6 {
    background-position: -192px -46px;
    width: 32px;
    height: 32px;
}

.open7 {
    background-position: -224px -46px;
    width: 32px;
    height: 32px;
}

.open8 {
    background-position: -256px -46px;
    width: 32px;
    height: 32px;
}

.blank {
    background-position: 0 -78px;
    width: 32px;
    height: 32px;
}

.bombflagged {
    background-position: -32px -78px;
    width: 32px;
    height: 32px;
}

.bombdeath {
    background-position: -64px -78px;
    width: 32px;
    height: 32px;
}

.bombmisflagged {
    background-position: -96px -78px;
    width: 32px;
    height: 32px;
}

.bombrevealed {
    background-position: -128px -78px;
    width: 32px;
    height: 32px;
}

.question {
    background-position: -160px -78px;
    width: 32px;
    height: 32px;
}

.questionpressed {
    background-position: -192px -78px;
    width: 32px;
    height: 32px;
}

.facesmile {
    background-position: 0 -110px;
    width: 52px;
    height: 52px;
}

.facepressed {
    background-position: -52px -110px;
    width: 52px;
    height: 52px;
}

.faceooh {
    background-position: -104px -110px;
    width: 52px;
    height: 52px;
}

.facedead {
    background-position: -156px -110px;
    width: 52px;
    height: 52px;
}

.facewin {
    background-position: -208px -110px;
    width: 52px;
    height: 52px;
}

.bordertl {
    background-position: 0 -162px;
    width: 20px;
    height: 20px;
}

.bordertr {
    background-position: -20px -162px;
    width: 20px;
    height: 20px;
}

.borderbl {
    background-position: -40px -162px;
    width: 20px;
    height: 20px;
}

.borderbr {
    background-position: -60px -162px;
    width: 20px;
    height: 20px;
}

.bordertb {
    background-position: -80px -162px;
    width: 32px;
    height: 20px;
}

.borderjointl {
    background-position: -112px -162px;
    width: 20px;
    height: 20px;
}

.borderjointr {
    background-position: -132px -162px;
    width: 20px;
    height: 20px;
}

.borderlr {
    background-position: -268px -78px;
    width: 20px;
    height: 32px;
}

.borderlrlong {
    background-position: -268px -78px;
    width: 20px;
    height: 64px;
}

#mines_hundreds {
    margin: 8px 0 10px 12px;
}

#mines_tens {
    margin: 8px 0 10px 0;
}

#mines_ones {
    margin: 8px 0 10px 0;
}

#seconds_hundreds {
    margin: 8px 0 10px 0;
}

#seconds_tens {
    margin: 8px 0 10px 0;
}

#seconds_ones {
    margin: 8px 12px 10px 0;
}

#face {
    margin-top: 6px;
    margin-bottom: 6px;
}

.dialog {
    left: 30px;
    top: 130px;
}

notice {
    display: none;
}

@media only screen and (max-width: 820px) {
    body > * {
        display: none;
    }

    notice {
        display: initial;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: white;
        text-decoration: underline;
        font-weight: bolder;
        font-family: 'Comic Sans MS';
        font-size: 24px;
    }
}

/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
/* #f00 */
</style>
