import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HttpClientModule } from "@angular/common/http";
import { AppComponent } from './app.component';
import { ChessBoardComponent } from './modules/chess-board/chess-board.component';
import { ComputerModeComponent } from './modules/computer-mode/computer-mode.component';
import { NavMenuComponent } from './modules/nav-menu/nav-menu.component';
import { AppRoutingModule } from './routes/app-routing.module';
import { PlayAgainstComputerDialogComponent } from './modules/play-against-computer-dialog/play-against-computer-dialog.component';
import { MoveListComponent } from './modules/move-list/move-list.component';
import { TimestampLogger } from './interfaces/timesTampLog';
import { DebugLogger } from './interfaces/debugLogger';
import { ConsoleLogger } from './interfaces/consoleLoger';
import { LoggerService } from './logger.service';
import { MoveLoggerDecorator } from './interfaces/MoveLoggerDecorator';
import { MemoryLogger } from './interfaces/MemoryLog';
import { MultiLogger } from './interfaces/multiLogger';

@NgModule({
  declarations: [
    AppComponent,
    ChessBoardComponent,
    ComputerModeComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    NavMenuComponent,
    PlayAgainstComputerDialogComponent,
    MoveListComponent,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor() {
    const memoryLogger = new MemoryLogger();
    const decoratorLogger = new TimestampLogger(new DebugLogger(new ConsoleLogger()));

    const multiLogger = new MultiLogger(decoratorLogger, memoryLogger);

    LoggerService.instance.setLogger(multiLogger);
    LoggerService.instance.memoryLogger = memoryLogger;
  }
}
